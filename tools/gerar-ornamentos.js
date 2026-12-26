/*
 * Gera as faixas ornamentais (estilo tatuagem de Bornéu / Dayak) usadas no lugar dos marquees de texto.
 * Uso: node tools/gerar-ornamentos.js
 * Saída: assets/img/ornamento-*.svg
 *
 * Cada SVG é um "ladrilho" que se repete na horizontal sem emenda.
 * Para usar um desenho próprio, basta substituir o arquivo SVG mantendo a altura do viewBox (120).
 */
const fs = require('fs');
const path = require('path');

const H = 120;
const MID = H / 2;
const TAU = Math.PI * 2;
const f = (n) => Math.round(n * 100) / 100;

/** Transforma uma linha central em forma chapada com espessura variável (traço de agulha que afina). */
function tapered(pts, widthAt) {
  const len = [0];
  for (let i = 1; i < pts.length; i++) {
    len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const total = len[len.length - 1];
  const left = [], right = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const m = Math.hypot(tx, ty) || 1;
    tx /= m; ty /= m;
    const w = widthAt(len[i] / total) / 2;
    left.push([p[0] - ty * w, p[1] + tx * w]);
    right.push([p[0] + ty * w, p[1] - tx * w]);
  });
  const all = left.concat(right.reverse());
  return 'M' + all.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
}

/** Espiral de Arquimedes do centro (s=0) até a borda (s=1). */
function spiral(cx, cy, R, turns, endAngle, dir, steps = 90) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const s = i / steps;
    const th = endAngle + dir * turns * TAU * (1 - s);
    const r = R * (0.1 + 0.9 * s);
    pts.push([cx + r * Math.cos(th), cy + r * Math.sin(th)]);
  }
  return pts;
}

function bezier(p0, c0, c1, p1, steps = 30) {
  const pts = [];
  for (let i = 1; i < steps; i++) {
    const t = i / steps, u = 1 - t;
    pts.push([
      u * u * u * p0[0] + 3 * u * u * t * c0[0] + 3 * u * t * t * c1[0] + t * t * t * p1[0],
      u * u * u * p0[1] + 3 * u * u * t * c0[1] + 3 * u * t * t * c1[1] + t * t * t * p1[1]
    ]);
  }
  return pts;
}

/** Curva de Bézier com as duas pontas incluídas. */
const bez = (p0, c0, c1, p1) => [p0, ...bezier(p0, c0, c1, p1), p1];

/**
 * Gancho duplo em S: duas espirais ligadas por uma curva, grosso no meio e fino nas pontas.
 * Retorna { svg, w } centrado em (ox + w/2, MID).
 */
function sScroll(ox, { R = 22, d = 24, turns = 1.55, wMax = 10, wMin = 1.6, flip = false, rotate = 0, scale = 1, ink }) {
  const w = (2 * d + 2 * R + 24) * scale;
  const A = spiral(-d, 0, R, turns, Math.PI / 2, 1);       // centro -> base da espiral esquerda
  const B = A.map(([x, y]) => [-x, -y]).reverse();          // simetria pontual: topo da direita -> centro
  const pA = A[A.length - 1], pB = B[0], k = d * 1.1;
  const line = A.concat(bezier(pA, [pA[0] + k, pA[1]], [pB[0] - k, pB[1]], pB), B);
  const d1 = tapered(line, (u) => wMin + (wMax - wMin) * Math.pow(Math.sin(Math.PI * u), 0.55));
  // Bornéu: pente de 3 espinhos curtos saindo do lado de fora de cada espiral, curvados no sentido do giro
  let thorns = '';
  [[-d, Math.PI, 1], [d, 0, -1]].forEach(([cx, mid, sg]) => {
    [-0.62, 0, 0.62].forEach((da, k) => {
      const th = mid + da, r0 = R * 0.9, len = k === 1 ? 14 : 10;
      const p0 = [cx + r0 * Math.cos(th), r0 * Math.sin(th)];
      const nx = Math.cos(th), ny = Math.sin(th), tx = -ny * sg, ty = nx * sg;
      const p1 = [p0[0] + nx * len + tx * 4.5, p0[1] + ny * len + ty * 4.5];
      const c0 = [p0[0] + nx * len * 0.45, p0[1] + ny * len * 0.45];
      const c1 = [p0[0] + nx * len * 0.85 + tx * 1, p0[1] + ny * len * 0.85 + ty * 1];
      thorns += `<path d="${tapered(bez(p0, c0, c1, p1), (u) => 0.3 + 6.4 * Math.pow(1 - u, 0.8))}"/>`;
    });
  });
  const eyes = `<circle cx="${f(A[0][0])}" cy="${f(A[0][1])}" r="2.6"/><circle cx="${f(B[B.length - 1][0])}" cy="${f(B[B.length - 1][1])}" r="2.6"/>`;
  const tr = `translate(${f(ox + w / 2)} ${MID}) rotate(${rotate}) scale(${scale} ${flip ? -scale : scale})`;
  return { svg: `<g transform="${tr}" fill="${ink}"><path d="${d1}"/>${thorns}${eyes}</g>`, w };
}

/** Bunga terung: anel central com pétalas em gancho girando no mesmo sentido. */
function terung(ox, { ringR = 12, petals = 6, rs = 10, ink, accent, paper, look = 0, scale = 1 }) {
  const ext = ringR + 2 * rs - 1;
  const w = 2 * ext * scale + 8;
  const cx = ox + w / 2;
  let out = '';
  for (let i = 0; i < petals; i++) {
    const phi = (i / petals) * TAU;
    const Rp = ringR + rs;
    const c = [Rp * Math.cos(phi), Rp * Math.sin(phi)];
    const pts = [];
    const steps = 70, turns = 1.15;
    for (let j = steps; j >= 0; j--) {          // borda (presa no anel) -> centro da espiral
      const s = j / steps;
      const th = phi + Math.PI - turns * TAU * (1 - s);
      const r = rs * (0.12 + 0.88 * s);
      pts.push([c[0] + r * Math.cos(th), c[1] + r * Math.sin(th)]);
    }
    out += `<path d="${tapered(pts, (u) => 1.3 + 6.8 * Math.pow(1 - u, 0.8))}"/>`;
  }
  out += `<circle r="${ringR}" fill="none" stroke="${ink}" stroke-width="4.1"/>`;
  out += `<circle r="${f(ringR * 0.42)}" fill="${accent}"/>`;
  return { svg: `<g transform="translate(${f(cx)} ${MID}) scale(${scale})" fill="${ink}">${out}</g>`, w };
}

/* ---------- fogo ----------
   Três línguas de fogo no mesmo traço do S: cada uma nasce numa espiral áurea (cresce φ a cada quarto
   de volta), sai por cima indo para a frente e afina até a ponta, com uma chicotada no fim.
   Os tamanhos seguem Fibonacci: espirais 21 / 13 / 8 e comprimentos 84 / 52 / 32. */
const PHI = (1 + Math.sqrt(5)) / 2;
function lingua(c, R, L, wMax, { voltas = 1.5, sobe = 0.03, onda = 0.35, flick = 0.1, w0 = 0.3, k1 = 0.6, k2 = 0.85 } = {}) {
  const T = voltas * TAU, pts = [], N = 80, end = -Math.PI / 2;
  for (let i = 0; i <= N; i++) {
    const t = i / N, th = end - T * (1 - t), r = R * Math.pow(PHI, -(T * (1 - t)) / (Math.PI / 2));
    pts.push([c[0] + r * Math.cos(th), c[1] + r * Math.sin(th)]);
  }
  const p0 = pts[pts.length - 1];
  const mid = [p0[0] + L * 0.55, p0[1] - L * sobe * 0.5 + L * onda * 0.25];
  const tip = [p0[0] + L, p0[1] - L * sobe - L * flick];
  const a1 = bezier(p0, [p0[0] + L * 0.25, p0[1]], [mid[0] - L * 0.2, mid[1]], mid, 30);
  const a2 = bezier(mid, [mid[0] + L * 0.2, mid[1]], [tip[0] - L * 0.12, tip[1] + L * flick * 0.8], tip, 30);
  const all = pts.concat(a1, [mid], a2, [tip]), ns = pts.length / all.length;
  return tapered(all, (u) => u < ns ? wMax * (w0 + (1 - w0) * Math.pow(u / ns, k1)) : 0.3 + (wMax - 0.3) * Math.pow(1 - (u - ns) / (1 - ns), k2));
}
const FOGO_D = [[[0, 4], 21, 84, 17], [[28, -28], 13, 52, 12.5], [[30, 18], 8, 32, 9]].map(([c, R, L, w]) => lingua(c, R, L, w)).join(' ');
const FOGO_BOX = (() => {
  const n = FOGO_D.match(/-?\d+(\.\d+)?/g).map(Number), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
})();
/**
 * Fogo com altura h, na cor de destaque. A cabeça (espirais) vai na frente, as pontas ficam para trás.
 * Desenhado indo para a esquerda; vira sozinho nas faixas que andam para a direita (rev).
 */
function fogo(ox, { h = 50, flipY = false, rev = false, accent }) {
  const k = h / FOGO_BOX.h, w = FOGO_BOX.w * k, fx = rev ? -k : k, fy = flipY ? -k : k;
  const tx = (rev ? ox + w : ox) - FOGO_BOX.x * fx, ty = MID + (flipY ? 1 : -1) * h / 2 - FOGO_BOX.y * fy;
  return { svg: `<path fill="${accent}" transform="translate(${f(tx)} ${f(ty)}) scale(${f(fx)} ${f(fy)})" d="${FOGO_D}"/>`, w };
}

/* ---------- artes do Marco (material-do-marco/MARCO SURREAL AESTHETICS/ARTES FAIXA SITE.png) ----------
   Vetorizadas com tools/faixa-artes/vetorizar.js (Potrace) e guardadas em tools/faixa-artes/artes.json. */
const ARTES = JSON.parse(fs.readFileSync(path.join(__dirname, 'faixa-artes', 'artes.json'), 'utf8'));
/* Elementos orientais antigos (água, vento, pedra; não usados hoje): vetorizados das imagens de referência do Marco em
   "material-do-marco/MARCO SURREAL AESTHETICS/elementos oriental/IMAGENS CHAT" com tools/faixa-elementos/vetorizar.js. */
Object.assign(ARTES, JSON.parse(fs.readFileSync(path.join(__dirname, 'faixa-elementos', 'elementos.json'), 'utf8')));
/* As 2 pedras e os 2 fogos desenhados pelo Marco ("elementos oriental/PEDRA E FOGO.png"),
   vetorizados com tools/faixa-pedra-fogo/vetorizar.js: pedraM1, pedraM2, fogoM1, fogoM2. */
Object.assign(ARTES, JSON.parse(fs.readFileSync(path.join(__dirname, 'faixa-pedra-fogo', 'pedra-fogo.json'), 'utf8')));

/**
 * Separa um desenho em peças: cada contorno de fora com os seus furos.
 * Devolve as peças da maior para a menor (pela área), cada uma com o seu "d".
 */
function pecas(d) {
  const subs = d.split(/(?=M)/).map((t) => t.trim()).filter(Boolean).map((t) => {
    const n = t.match(/-?\d+(\.\d+)?/g).map(Number); let A = 0;
    for (let i = 0; i + 3 < n.length; i += 2) A += n[i] * n[i + 3] - n[i + 2] * n[i + 1];
    const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
    return { t, A: A / 2, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
  });
  const sinal = Math.sign(subs.reduce((m, q) => (Math.abs(q.A) > Math.abs(m.A) ? q : m)).A);
  const fora = subs.filter((q) => Math.sign(q.A) === sinal).map((q) => ({ ...q, furos: [] }));
  const dentro = (b, c) => c[0] <= b[0] && c[1] <= b[1] && c[2] >= b[2] && c[3] >= b[3];
  const area = (b) => (b[2] - b[0]) * (b[3] - b[1]);
  subs.filter((q) => Math.sign(q.A) !== sinal).forEach((q) => {
    const dono = fora.filter((o) => dentro(q.box, o.box)).sort((x, y) => area(x.box) - area(y.box))[0];
    if (dono) dono.furos.push(q.t);
  });
  return fora.sort((x, y) => Math.abs(y.A) - Math.abs(x.A)).map((o) => [o.t, ...o.furos].join(' '));
}

/**
 * Coloca uma arte com altura h, centrada na faixa.
 * flip espelha na horizontal, flipY na vertical; cor 'acc' usa a cor de destaque.
 * engrossa: soma um contorno da mesma cor (em unidades da faixa), para os olhinhos pequenos não sumirem.
 */
function arte(ox, { nome, h = 50, rot = 0, flip = false, flipY = false, cor, dy = 0, engrossa = 0, segue = false, rev = false, menorAcc = false, ink, accent }) {
  if (segue && rev) flip = !flip; // peças com direção (o fogo) viram nas faixas que andam para a direita
  const a = ARTES[nome], fill = cor === 'acc' ? accent : ink;
  // rot = giro em graus; a caixa é recalculada com o desenho já girado, e h vale para essa caixa
  let bx = 0, by = 0, bw = a.w, bh = a.h;
  if (rot) {
    const n = a.d.match(/-?\d+(\.\d+)?/g).map(Number), c = Math.cos(rot * Math.PI / 180), sn = Math.sin(rot * Math.PI / 180);
    const xs = [], ys = [];
    for (let i = 0; i + 1 < n.length; i += 2) { xs.push(n[i] * c - n[i + 1] * sn); ys.push(n[i] * sn + n[i + 1] * c); }
    bx = Math.min(...xs); by = Math.min(...ys); bw = Math.max(...xs) - bx; bh = Math.max(...ys) - by;
  }
  const k = h / bh, w = bw * k;
  const tx = flip ? ox + w : ox, ty = MID - h / 2 + dy + (flipY ? h : 0);
  const st = engrossa ? ` stroke="${fill}" stroke-width="${f(engrossa / k)}" stroke-linejoin="round"` : '';
  const giro = rot ? ` translate(${f(-bx)} ${f(-by)}) rotate(${rot})` : '';
  const tr = `transform="translate(${f(tx)} ${f(ty)}) scale(${f(flip ? -k : k)} ${f(flipY ? -k : k)})${giro}"`;
  // menorAcc: a peça menor do desenho (ex. a pedrinha da frente) vai na cor de destaque
  if (menorAcc) {
    // só a 2ª maior peça (com os furos dela) muda de cor; bolinhas soltas seguem na cor da pedra
    const [maior, segunda, ...resto] = pecas(a.d);
    return { svg: `<g fill-rule="evenodd" ${tr}><path fill="${fill}"${st} d="${[maior, ...resto].join(' ')}"/><path fill="${accent}"${st} d="${segunda}"/></g>`, w };
  }
  return { svg: `<path fill="${fill}"${st} fill-rule="evenodd" ${tr} d="${a.d}"/>`, w };
}

/** Sorteio com semente: o mesmo cacho sai igual toda vez que o gerador roda. */
function sorteio(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/**
 * Cacho de olhinhos. As fileiras são simétricas de cima para baixo (ex. 2-3-2 ou 3-2-3) e cada olho
 * leva um empurrãozinho sorteado (posição e lado para onde olha), então o cacho parece solto,
 * sem virar grade. Todos com a mesma altura (eh). acc = quais olhos (0, 1, 2…) vão na cor de destaque.
 */
function olhar(ox, { de, linhas, seed = 1, eh = 22, passoX = 50, passoY = 25, mexe = [4, 2], acc = [], ink, accent }) {
  const rnd = sorteio(seed), postos = [];
  let i = 0;
  linhas.forEach((n, r) => {
    const yRow = (r - (linhas.length - 1) / 2) * passoY;
    for (let c = 0; c < n; c++, i++) {
      const nome = de[i % de.length], A = ARTES[nome], ew = A.w * eh / A.h;
      const cx = (c - (n - 1) / 2) * passoX + (rnd() * 2 - 1) * mexe[0];
      const cy = yRow + (r === 0 || r === linhas.length - 1 ? 0 : (rnd() * 2 - 1) * mexe[1]);
      postos.push({ nome, x: cx - ew / 2, y: cy, w: ew, flip: rnd() < 0.5, acc: acc.includes(i) });
    }
  });
  const x0 = Math.min(...postos.map((p) => p.x)), x1 = Math.max(...postos.map((p) => p.x + p.w));
  const svg = postos.map((p) => arte(ox + p.x - x0, { nome: p.nome, h: eh, dy: p.y, flip: p.flip, cor: p.acc ? 'acc' : '', engrossa: 1.5, ink, accent }).svg).join('');
  return { svg, w: x1 - x0 };
}

/** Borda "dentes": linha fina + fileira de triângulos apontando para dentro (a primeira versão). */
function bordaTriangulos(W, ink) {
  const n = Math.round(W / 12), tw = W / n;
  let top = '', bot = '';
  for (let i = 0; i < n; i++) {
    const x = i * tw;
    top += `M${f(x)} 6L${f(x + tw)} 6L${f(x + tw / 2)} 14Z`;
    bot += `M${f(x)} ${H - 6}L${f(x + tw)} ${H - 6}L${f(x + tw / 2)} ${H - 14}Z`;
  }
  return `<g fill="${ink}"><rect y="1.5" width="${W}" height="2.5"/><rect y="${H - 4}" width="${W}" height="2.5"/><path d="${top}${bot}"/></g>`;
}

/** Borda "contas": só a fieira de olhinhos (bolinha com pupila), sem a linha. */
function bordaContas(W, ink, paper) {
  const n = Math.round(W / 15), tw = W / n;
  let beads = '';
  for (let i = 0; i < n; i++) {
    const x = f(i * tw + tw / 2);
    for (const y of [10.5, H - 10.5]) beads += `<circle cx="${x}" cy="${y}" r="3.3" fill="${paper}" stroke="${ink}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="1.3"/>`;
  }
  return `<g fill="${ink}">${beads}</g>`;
}

// Qual borda usar: 'triangulos' (teste pedido pelo Marco) ou 'contas'.
const BORDA = 'triangulos';

const MOTIVOS = { terung, s: sScroll, arte, olhar, fogo };

/* ---------- equilíbrio ótico ----------
   Espaço igual entre as caixas das peças não parece igual: o fogo termina em pontas soltas, a pedra
   tem a base larga, o S fecha nas espirais. Por isso cada peça é medida no navegador
   (tools/faixa-medir.js grava tools/faixa-medidas.json) e:
   - esq/dir: quanto da caixa, de cada lado, tem só 3% da tinta. O vão entre duas peças é medido
     entre essas bordas "visuais", e fica igual (VAO) em toda a faixa;
   - cy: centro ótico na vertical = média entre o meio da caixa e o centro de massa da tinta.
     A peça sobe ou desce até esse centro ficar no meio da faixa.
   Sem medida (peça nova ainda não medida), vale a caixa: vão de 14 e sem ajuste vertical. */
const VAO = 26;
const MEDIDAS_ARQ = path.join(__dirname, 'faixa-medidas.json');
const MEDIDAS = fs.existsSync(MEDIDAS_ARQ) ? JSON.parse(fs.readFileSync(MEDIDAS_ARQ, 'utf8')) : {};
const chave = (item) => (item.type === 'arte' ? `${item.nome}@${item.h}` : `${item.type}${item.petals || 6}`);
function medida(item, rev) {
  const m = MEDIDAS[chave(item)];
  if (!m) return { esq: (VAO - 14) / 2, dir: (VAO - 14) / 2, dy: 0 };
  const espelhado = item.type === 'arte' && !!item.flip !== !!(item.segue && rev);
  return { esq: espelhado ? m.dir : m.esq, dir: espelhado ? m.esq : m.dir, dy: item.type === 'arte' ? f(MID - m.cy) : 0 };
}

function build(sequence, { ink, accent, paper, rev = false }) {
  const med = sequence.map((item) => medida(item, rev));
  let x = 0, body = '';
  sequence.forEach((item, i) => {
    const g = MOTIVOS[item.type](x, { ink, accent, paper, rev, ...item, dy: (item.dy || 0) + med[i].dy });
    body += g.svg;
    x += g.w + (item.gap ?? (VAO - med[i].dir - med[(i + 1) % sequence.length].esq));
  });
  const W = Math.round(x);
  const borda = BORDA === 'contas' ? bordaContas(W, ink, paper) : bordaTriangulos(W, ink);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMinYMid meet">` +
    borda + body + '</svg>\n';
}

const INK = '#121110', COTTON = '#ECE8D4', VERMILION = '#D93829', OCHRE = '#E2A025', FOREST = '#162A24';
// rodada 66: nas faixas escuras o claro é o mesmo creme dos textos (--creme), não o branco do papel
const CREME = '#EDE3C6';

// Composição (desenhos do Marco): cada pedra e cada fogo fica entre um S e o S espelhado, e a flor
// separa os grupos. Todas as peças têm a mesma altura e o mesmo espaço entre si.
// flor · S · fogo1 · S' · pedra1 · S · flor · S' · fogo2 · S · pedra2 · S'
// O fogo vai na cor de destaque, com a cabeça para o lado em que a faixa anda;
// na pedra, só a pedrinha da frente vai na cor de destaque.
const ALT = 50;
const S = { type: 'arte', nome: 'espiralS', h: ALT }, SR = { ...S, flip: true };
const FOGO = { type: 'arte', h: 62, cor: 'acc', segue: true }; // o fogo é largo: um pouco maior que as outras peças
const PEDRA = { type: 'arte', h: 52, menorAcc: true };
// Teste para o Marco visualizar: a pedra de antes (pedra1, a das referências) no lugar das pedras dele.
// Para voltar às pedras do Marco, troque PEDRA_TESTE para false.
const PEDRA_TESTE = true;
const PEDRA_A = PEDRA_TESTE ? { ...PEDRA, nome: 'pedra1', h: 50 } : { ...PEDRA, nome: 'pedraM1' };
const PEDRA_B = PEDRA_TESTE ? { ...PEDRA, nome: 'pedra1', h: 50, flip: true } : { ...PEDRA, nome: 'pedraM2' };
const sequencia = [
  { type: 'terung' }, S, { ...FOGO, nome: 'fogoM1' }, SR, PEDRA_A, S,
  { type: 'terung', petals: 7 }, SR, { ...FOGO, nome: 'fogoM2' }, S, PEDRA_B, SR
];
// faixa creme: a mesma sequência começando na outra metade
const sequenciaCreme = [...sequencia.slice(6), ...sequencia.slice(0, 6)];

// As faixas com --reverse andam para a direita: as versões "-rev" têm o fogo virado para esse lado.
const files = {
  'ornamento-espiral.svg': build(sequencia, { ink: INK, accent: VERMILION, paper: COTTON }),
  'ornamento-terung.svg': build(sequenciaCreme, { ink: INK, accent: VERMILION, paper: COTTON }),
  'ornamento-terung-rev.svg': build(sequenciaCreme, { ink: INK, accent: VERMILION, paper: COTTON, rev: true }),
  'ornamento-espiral-claro.svg': build(sequencia, { ink: CREME, accent: OCHRE, paper: FOREST }),
  'ornamento-espiral-claro-rev.svg': build(sequencia, { ink: CREME, accent: OCHRE, paper: FOREST, rev: true })
};

const outDir = path.join(__dirname, '..', 'assets', 'img');
fs.mkdirSync(outDir, { recursive: true });
for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), svg);
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  console.log(`${name}  ${vb[1]}x${vb[2]}  ratio=${(vb[1] / vb[2]).toFixed(4)}  ${(svg.length / 1024).toFixed(1)} KB`);
}


// FAIXA_PECAS=arquivo.json grava cada peça da faixa sozinha, sem espelhar e sem ajuste,
// para o tools/faixa-medir.js medir.
if (process.env.FAIXA_PECAS) {
  const lista = {};
  for (const item of sequencia) {
    const g = MOTIVOS[item.type](0, { ink: '#000', accent: '#000', paper: '#fff', ...item, flip: false, dy: 0 });
    lista[chave(item)] = { w: g.w, svg: g.svg };
  }
  fs.writeFileSync(process.env.FAIXA_PECAS, JSON.stringify(lista));
}
