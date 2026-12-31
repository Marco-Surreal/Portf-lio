/*
 * CARREGA O CONTEÚDO DO SITE
 * ------------------------------------------------------------
 * O conteúdo NÃO fica mais aqui. Ele fica em conteudo/*.json:
 *   textos-e-contatos.json  apresentação, bio, e-mail, WhatsApp, redes
 *   produtos.json           loja
 *   trabalhos.json          portfólio
 *   flashes.json            flash book
 * Esses arquivos são editados pelo painel Pages CMS (app.pagescms.org), configurado em .pages.yml.
 *
 * Este arquivo busca os 4 arquivos, arruma o que vem do painel (campos vazios, ids, listas)
 * e entrega o resultado em window.SITE_DADOS (uma Promise), que o main.js espera.
 *
 * Campos:
 * - imagem / imagens: caminho da foto (ex.: "assets/img/fotos/vaso.jpg"). Vazio mostra o placeholder hachurado.
 * - destaque: true  → aparece na página inicial.
 * - demo: true      → dado de demonstração; mostra o selo "DEMO".
 * - produtos: categoria "camiseta" | "print" | "ecobag" | "adesivo" | "ceramica" | "objeto";
 *   preco vazio = "Preço a definir" (sem botão de compra); estoque = máximo na sacola;
 *   disponibilidade "disponivel" | "esgotado" | "sob-encomenda".
 *   youdraw_produto (número do produto na YouDraw) + tamanhos [{tamanho, preco, youdraw_variante}]: produto feito e enviado
 *   pela YouDraw, pago no checkout dela (commerce.js). Viram p.youdraw e p.tamanhos [{tamanho, preco, variante}].
 * - trabalhos: categoria "tatuagem" | "design" | "ceramica"; produtoId liga o trabalho a um produto.
 *   blocos (lista): a página do trabalho (trabalho/?id=), como no Behance. Cada bloco é uma linha com
 *   imagens (fotos lado a lado), legendas (uma por foto, na mesma ordem; aparecem no visor da tatuagem), video (link) + formato ("horizontal" | "vertical" | "quadrado") e/ou texto.
 *   behance: link do projeto no Behance (botão no fim da página).
 * - Inglês e espanhol: qualquer campo pode ter a versão "_en" (site em inglês, en/) e "_es" (espanhol, es/) ao lado,
 *   ex.: titulo_en, descricao_es, texto_en dentro dos blocos. Vazio = aparece o português. Ver traduzir().
 * - trabalhos: a linha "Tipo" da ficha (ex.: Identidade visual) vira t.tipo (card e topo da página do trabalho).
 * - flashes: estado "disponivel" | "reservado" | "tatuado";
 *   tamanho "folha" (a arte ocupa a folha inteira) | "pequena" (até 3 pequenas seguidas dividem a mesma folha)
 *   | "pagina" (folha montada: a imagem já é a página inteira, com papel e várias artes).
 */
(function () {
  'use strict';
  var RAIZ = document.body.getAttribute('data-raiz') || '';
  var LINGUA = document.body.getAttribute('data-lingua') || 'pt';
  var ARQUIVOS = ['textos-e-contatos', 'produtos', 'trabalhos', 'flashes'];

  function buscar(nome) {
    // no-cache: o navegador confere se o arquivo mudou, para a edição do painel aparecer logo
    return fetch(RAIZ + 'conteudo/' + nome + '.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(nome + ': ' + r.status); return r.json(); })
      .catch(function (e) { console.error('Conteúdo não carregou:', e); return {}; });
  }

  function texto(v) { return v == null ? '' : String(v).trim(); }
  function numeroOuNulo(v) { return v === '' || v == null || isNaN(Number(v)) ? null : Number(v); }
  function lista(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  /** Versão da língua da página: no site em inglês, "titulo_en" (se preenchido) entra no lugar de "titulo"; no espanhol, "titulo_es".
      Vale para qualquer campo, também dentro de listas (ficha, detalhes, blocos). Vazio = fica o português. Os campos _en e _es saem. */
  function traduzir(v) {
    if (Array.isArray(v)) return v.map(traduzir);
    if (!v || typeof v !== 'object') return v;
    var o = {};
    Object.keys(v).forEach(function (k) { if (!/_(en|es)$/.test(k)) o[k] = traduzir(v[k]); });
    Object.keys(v).forEach(function (k) {
      var m = /^(.+)_(en|es)$/.exec(k), tr = v[k];
      if (!m || m[2] !== LINGUA) return;
      if (Array.isArray(tr) ? tr.some(function (x) { return texto(x); }) : texto(tr)) o[m[1]] = traduzir(tr);
    });
    return o;
  }
  /** Foto salva pelo painel. "/assets/..." vira "assets/..." porque o site fica em /Portf-lio/, não na raiz do domínio. */
  function foto(v) { return texto(v).replace(/^\/(?=assets\/)/, ''); }
  /** [{campo, valor}] do painel → { campo: valor } que o site usa. Linhas vazias saem. */
  function pares(v) {
    if (!Array.isArray(v)) return v || {};
    var o = {};
    v.forEach(function (p) { if (p && texto(p.campo)) o[texto(p.campo)] = texto(p.valor); });
    return o;
  }
  /** Gera um id a partir do nome quando o painel deixou o campo vazio (ex.: "Vaso Azul" → "vaso-azul"). */
  function slug(s) {
    return texto(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function idsUnicos(itens, prefixo, base) {
    var usados = {};
    itens.forEach(function (it, i) {
      var id = texto(it.id) || slug(base(it)) || (prefixo + (i + 1));
      var final = id, n = 2;
      while (usados[final]) final = id + '-' + n++;
      usados[final] = true;
      it.id = final;
    });
    return itens;
  }

  window.SITE_DADOS = Promise.all(ARQUIVOS.map(buscar)).then(function (r) {
    // o que depende do texto em português fica marcado antes da tradução: a linha "Tipo" da ficha e o selo de peça única
    lista((r[2] || {}).trabalhos).forEach(function (t) {
      if (t && Array.isArray(t.ficha)) t.ficha.forEach(function (l) { if (l && typeof l === 'object') l.chave = texto(l.campo); });
    });
    lista((r[1] || {}).produtos).forEach(function (p) { if (p && typeof p === 'object') p.unica = /única/i.test(texto(p.edicao)); });
    r = r.map(traduzir);
    var config = r[0] || {};
    config.bio = lista(config.bio).map(texto).filter(Boolean);
    config.video_capa = foto(config.video_capa); // rodada 59: vídeo atrás do título da página inicial (vazio = mosaico de trabalhos)
    config.video_capa_celular = foto(config.video_capa_celular); // rodada 74: o mesmo vídeo em pé, para telas em pé
    config.foto_sobre = foto(config.foto_sobre); // rodada 60: foto grande do Sobre

    var produtos = lista(r[1].produtos).filter(Boolean).map(function (p) {
      p.preco = numeroOuNulo(p.preco);
      var est = numeroOuNulo(p.estoque);
      p.estoque = est == null ? 1 : est;
      p.disponibilidade = p.disponibilidade || 'disponivel';
      p.imagens = lista(p.imagens).map(foto).filter(Boolean);
      // rodada 104: quais fotos aparecem nas miniaturas (posições em imagens); vazio = todas
      p.miniaturas = lista(p.miniaturas).map(numeroOuNulo).filter(function (i) { return i != null && i < p.imagens.length; });
      p.detalhes = pares(p.detalhes);
      // feito pela YouDraw: número do produto lá e os tamanhos (cada um com preço e número da variante)
      p.youdraw = numeroOuNulo(p.youdraw_produto);
      delete p.youdraw_produto;
      p.tamanhos = lista(p.tamanhos).filter(function (s) { return s && texto(s.tamanho); }).map(function (s) {
        // formato (ex.: Pôster, Quadro · moldura preta), produto da YouDraw do formato e a foto dele (posição em imagens, a partir de 0)
        return { tamanho: texto(s.tamanho), preco: numeroOuNulo(s.preco), variante: numeroOuNulo(s.youdraw_variante),
                 formato: texto(s.formato), tipo: texto(s.tipo), cor: texto(s.cor), cor_hex: texto(s.cor_hex),
                 produto: numeroOuNulo(s.youdraw_produto), foto: numeroOuNulo(s.foto) };
      });
      // sem preço próprio, vale o menor preço entre os tamanhos ("a partir de")
      if (p.preco == null && p.tamanhos.length) {
        var precos = p.tamanhos.map(function (s) { return s.preco; }).filter(function (v) { return v != null; });
        if (precos.length) p.preco = Math.min.apply(null, precos);
      }
      return p;
    });
    idsUnicos(produtos, 'p', function (p) { return p.nome; });

    var trabalhos = lista(r[2].trabalhos).filter(Boolean).map(function (t) {
      // a linha "Tipo" da ficha (ex.: Identidade visual) vira t.tipo: aparece no card e no topo da página, não na lista da ficha
      var linhas = Array.isArray(t.ficha) ? t.ficha : [];
      var linhaTipo = linhas.filter(function (l) { return l && (l.chave || texto(l.campo)) === 'Tipo'; })[0];
      t.tipo = linhaTipo ? texto(linhaTipo.valor) : texto((t.ficha || {}).Tipo);
      t.ficha = pares(Array.isArray(t.ficha) ? linhas.filter(function (l) { return l !== linhaTipo; }) : t.ficha);
      delete t.ficha.Tipo;
      t.imagem = foto(t.imagem);
      if (!texto(t.produtoId)) delete t.produtoId;
      t.behance = texto(t.behance);
      // página do projeto: cada bloco é uma linha (fotos lado a lado, vídeo e/ou texto); blocos vazios saem
      t.blocos = lista(t.blocos).filter(Boolean).map(function (b) {
        return { imagens: lista(b.imagens).map(foto).filter(Boolean), legendas: lista(b.legendas).map(texto), video: texto(b.video),
                 formato: b.formato === 'vertical' || b.formato === 'quadrado' ? b.formato : 'horizontal', texto: texto(b.texto),
                 carrossel: b.carrossel === true };
      }).filter(function (b) { return b.imagens.length || b.video || b.texto; });
      return t;
    });
    idsUnicos(trabalhos, 't', function () { return ''; });

    var flashes = lista(r[3].flashes).filter(Boolean).map(function (f) {
      f.estado = f.estado || 'disponivel';
      f.tamanho = f.tamanho === 'pequena' || f.tamanho === 'pagina' ? f.tamanho : 'folha';
      f.imagem = foto(f.imagem);
      return f;
    });
    // flashes sem código ganham F01, F02... pela ordem
    flashes.forEach(function (f, i) { if (!texto(f.id)) f.id = 'F' + (i < 9 ? '0' : '') + (i + 1); });
    idsUnicos(flashes, 'F', function () { return ''; });

    return { config: config, produtos: produtos, trabalhos: trabalhos, flashes: flashes };
  });
})();
