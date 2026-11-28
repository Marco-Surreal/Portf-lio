/*
 * Monta as páginas do site a partir de tools/paginas/:
 *   layout.html  = cabeçalho, rodapé, sacola e modal (iguais em todas as páginas)
 *   <página>.html = o conteúdo de cada página (o que vai dentro de <main>)
 * Uso: node tools/gerar-paginas.js
 * Marcadores: {{RAIZ}} caminho até a raiz do site ("" na inicial, "../" nas outras),
 *             {{INICIO}} link da página inicial para âncoras (#topo, #contato).
 */
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const dir = path.join(__dirname, 'paginas');
const layout = fs.readFileSync(path.join(dir, 'layout.html'), 'utf8');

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
    descricao: 'Produto da loja do Marco Surreal.' }
];

for (const p of PAGINAS) {
  const nivel = p.saida.split('/').length - 1;
  const R = '../'.repeat(nivel);
  // rodapé claro onde a última seção é verde-escura (loja, produto e flashes), para as cores continuarem alternando
  const vars = { RODAPE: p.rodapeClaro ? ' footer--claro' : '', RAIZ: R, INICIO: R, PAGINA: p.nome, TITULO: p.titulo, DESCRICAO: p.descricao };
  const conteudo = fs.readFileSync(path.join(dir, p.nome + '.html'), 'utf8').replace(/\s+$/, '');
  const html = layout.replace('{{CONTEUDO}}', conteudo).replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
  const out = path.join(raiz, p.saida);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(p.saida);
}
