/*
 * Sacola com vários itens num pagamento só (rodada 103).
 *
 * A YouDraw não tem, fora do modo "Só checkout", uma API pública de carrinho. A vitrine dela (youdraw.store) guarda o
 * carrinho e cria um carrinho no servidor com o contato do comprador (rota carrinhos/contato, a mesma do "carrinho
 * abandonado"); o checkout abre esse carrinho com ?carrinho=<id>, com todos os itens e um frete só.
 * O navegador não pode chamar essa rota de outro domínio (sem CORS), então este Worker faz a chamada pelo site.
 *
 * POST /api/carrinho  { email, nome?, itens: [{ produto, variante, quantidade }] }
 *   -> 200 { checkout_url }   |  4xx/5xx { erro }
 * Só aceita pedidos vindos do próprio site e confere tudo (1 a 10 itens, 1 a 20 unidades, números, e-mail).
 * Se a YouDraw mudar a rota, a sacola do site volta sozinha para o pagamento item por item.
 */
const LOJA = 'marcosurreal';
const VITRINE = 'https://youdraw.store';

function json(dados, status) {
  return new Response(JSON.stringify(dados), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

function inteiro(v, min, max) {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
}

async function carrinho(request, url) {
  if (request.method !== 'POST') return json({ erro: 'metodo' }, 405);
  const origem = request.headers.get('Origin');
  if (origem && origem !== url.origin) return json({ erro: 'origem' }, 403);
  let corpo;
  try { corpo = await request.json(); } catch (e) { return json({ erro: 'corpo' }, 400); }
  const email = String((corpo && corpo.email) || '').trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ erro: 'email' }, 422);
  const nome = String((corpo && corpo.nome) || '').trim().slice(0, 80);
  const lista = Array.isArray(corpo && corpo.itens) ? corpo.itens : [];
  if (!lista.length || lista.length > 10) return json({ erro: 'itens' }, 422);
  const itens = [];
  for (const i of lista) {
    const produto = inteiro(i && i.produto, 1, 1e9), variante = inteiro(i && i.variante, 1, 1e12), quantidade = inteiro(i && i.quantidade, 1, 20);
    if (!produto || !variante || !quantidade) return json({ erro: 'itens' }, 422);
    itens.push({ product_id: produto, variant_id: variante, quantity: quantidade });
  }
  const dados = { email: email, itens: itens };
  if (nome) dados.nome = nome;
  let r;
  try {
    r = await fetch(VITRINE + '/api/storefront/' + LOJA + '/carrinhos/contato', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': 'marcosurreal-site' },
      body: JSON.stringify(dados)
    });
  } catch (e) { return json({ erro: 'youdraw' }, 502); }
  if (r.status !== 200) return json({ erro: 'youdraw-' + r.status }, 502);
  const res = await r.json().catch(function () { return null; });
  const id = res && res.data && res.data.carrinho_id;
  if (typeof id !== 'string' || !/^[0-9a-f-]{20,60}$/i.test(id)) return json({ erro: 'youdraw-sem-id' }, 502);
  return json({ checkout_url: VITRINE + '/' + LOJA + '/checkout?carrinho=' + encodeURIComponent(id) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/carrinho') return carrinho(request, url);
    if (url.pathname.startsWith('/api/')) return json({ erro: 'nao-existe' }, 404);
    return env.ASSETS.fetch(request);
  }
};
