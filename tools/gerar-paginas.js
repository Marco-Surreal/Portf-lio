/*
 * Monta as páginas do site a partir de tools/paginas/, em português (raiz do site), inglês (en/) e espanhol (es/):
 *   layout.html    = cabeçalho, rodapé, sacola e modal (iguais em todas as páginas)
 *   <página>.html  = o conteúdo de cada página (o que vai dentro de <main>)
 *   traducoes.json = os textos fixos das páginas em inglês e espanhol (a chave é o texto em português)
 * Uso: node tools/gerar-paginas.js
 * Marcadores: {{RAIZ}} caminho até a raiz do site, para arquivos (assets/, conteudo/);
 *             {{INICIO}} caminho até a página inicial da mesma língua, para links entre páginas e âncoras (#topo, #contato);
 *             {{LANG}} e {{LINGUA}} a língua da página; {{LINGUAS}} o planeta do topo com a lista de línguas;
 *             {{ALTERNATES}} os endereços da mesma página nas outras línguas (para o Google).
 * Tradução: um texto em português é trocado quando é o texto inteiro de um elemento ou o valor inteiro de um atributo
 *           (ex.: >Loja< ou aria-label="Sacola"). Chave com marcação (com "<") troca o trecho exato.
 *           Texto novo numa página: acrescente a tradução em traducoes.json. O gerador avisa chave que não foi usada.
 */
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const dir = path.join(__dirname, 'paginas');
const layout = fs.readFileSync(path.join(dir, 'layout.html'), 'utf8');
const TRADUCOES = JSON.parse(fs.readFileSync(path.join(dir, 'traducoes.json'), 'utf8'));
// endereço do site publicado: os links hreflang precisam do endereço completo
const SITE = 'https://marco-surreal.github.io/Portf-lio/';
const LINGUAS = [
  { cod: 'pt', lang: 'pt-BR', nome: 'Português', pasta: '' },
  { cod: 'en', lang: 'en', nome: 'English', pasta: 'en/' },
  { cod: 'es', lang: 'es', nome: 'Español', pasta: 'es/' }
];
// versão de cada arquivo (muda quando o arquivo muda): força o celular a baixar o CSS e o JS novos em vez de usar o guardado
const versao = (f) => require('crypto').createHash('md5').update(fs.readFileSync(path.join(raiz, f))).digest('hex').slice(0, 8);
const VERSOES = { V_CSS: versao('assets/css/style.css'), V_DATA: versao('assets/js/data.js'), V_COMMERCE: versao('assets/js/commerce.js'), V_MAIN: versao('assets/js/main.js') };

const PAGINAS = [
  { nome: 'inicio', saida: 'index.html', titulo: 'Marco Surreal — Artista multidisciplinar',
    descricao: 'Marco Surreal é um artista multidisciplinar com produção em tatuagem, design gráfico, ilustração e cerâmica. Loja, trabalhos selecionados, flashes e contato.' },
  { nome: 'loja', saida: 'loja/index.html', rodapeClaro: true, titulo: 'Loja · Marco Surreal',
    descricao: 'Loja do Marco Surreal: prints, camisetas, adesivos e cerâmicas.' },
  { nome: 'trabalhos', saida: 'trabalhos/index.html', titulo: 'Trabalhos · Marco Surreal',
    descricao: 'Trabalhos do Marco Surreal em tatuagem, design gráfico e cerâmica.' },
  { nome: 'flashes', saida: 'flashes/index.html', rodapeClaro: true, titulo: 'Flash book · Marco Surreal',
    descricao: 'Flash book do Marco Surreal: desenhos autorais para tatuagem.' },
  { nome: 'produto', saida: 'produto/index.html', rodapeClaro: true, titulo: 'Produto · Loja · Marco Surreal',
    descricao: 'Produto da loja do Marco Surreal.' },
  { nome: 'trabalho', saida: 'trabalho/index.html', titulo: 'Trabalho · Marco Surreal',
    descricao: 'Projeto do Marco Surreal: design gráfico, ilustração e tatuagem.' }
];

/** Troca os textos em português pelos da língua (regras no comentário do começo). */
function traduz(html, dic, usadas) {
  const tem = (k) => Object.prototype.hasOwnProperty.call(dic, k);
  for (const pt of Object.keys(dic)) {
    if (pt.includes('<') && html.includes(pt)) { html = html.split(pt).join(dic[pt]); usadas.add(pt); }
  }
  html = html.replace(/>([^<>]+)</g, (m, t) => {
    const k = t.trim();
    if (!tem(k)) return m;
    usadas.add(k);
    return '>' + t.replace(k, () => dic[k]) + '<';
  });
  return html.replace(/="([^"]*)"/g, (m, v) => {
    if (!tem(v)) return m;
    usadas.add(v);
    return '="' + dic[v] + '"';
  });
}
const GLOBO = '<svg class="nav-lang__globo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 9h17M3.5 15h17"/></svg>';
/** Planeta no fim do topo: abre a lista de línguas; cada uma leva para esta mesma página na sua língua
    (o main.js acrescenta ?id= e #seção). É um <details>: abre e fecha mesmo sem JavaScript. */
function linguasHtml(L, R, pastaPagina) {
  return '<details class="nav-lang"><summary class="nav-lang__btn" aria-label="Idioma" title="Idioma">' + GLOBO + '</summary>' +
    '<ul class="nav-lang__menu">' + LINGUAS.map((M) =>
      '<li><a href="' + (R + M.pasta + pastaPagina || './') + '" hreflang="' + M.lang + '" lang="' + M.lang + '"' +
      (M.cod === L.cod ? ' aria-current="true"' : '') + '>' + M.nome + '</a></li>').join('') + '</ul></details>';
}
function alternatesHtml(pastaPagina) {
  return LINGUAS.map((M) => '<link rel="alternate" hreflang="' + M.lang + '" href="' + SITE + M.pasta + pastaPagina + '" />')
    .concat('<link rel="alternate" hreflang="x-default" href="' + SITE + pastaPagina + '" />').join('\n  ');
}

const usadas = {};
for (const L of LINGUAS) {
  usadas[L.cod] = new Set();
  for (const p of PAGINAS) {
    const saida = L.pasta + p.saida;
    const R = '../'.repeat(saida.split('/').length - 1);
    const INICIO = '../'.repeat(p.saida.split('/').length - 1);
    const pastaPagina = p.saida.replace(/index\.html$/, '');
    // rodapé claro onde a última seção é verde-escura (loja, produto e flashes), para as cores continuarem alternando
    const vars = { RODAPE: p.rodapeClaro ? ' footer--claro' : '', RAIZ: R, INICIO, PAGINA: p.nome, TITULO: p.titulo, DESCRICAO: p.descricao,
      LANG: L.lang, LINGUA: L.cod, LINGUAS: linguasHtml(L, R, pastaPagina), ALTERNATES: alternatesHtml(pastaPagina), ...VERSOES };
    const conteudo = fs.readFileSync(path.join(dir, p.nome + '.html'), 'utf8').replace(/\s+$/, '');
    let html = layout.replace('{{CONTEUDO}}', conteudo).replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
    if (TRADUCOES[L.cod]) html = traduz(html, TRADUCOES[L.cod], usadas[L.cod]);
    const out = path.join(raiz, saida);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    console.log(saida);
  }
  const sobra = Object.keys(TRADUCOES[L.cod] || {}).filter((k) => !usadas[L.cod].has(k));
  if (sobra.length) console.log('AVISO (' + L.cod + '): tradução sem uso: ' + sobra.join(' | '));
}
