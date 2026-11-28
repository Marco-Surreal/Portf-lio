/*
 * Vetoriza as 2 pedras e os 2 fogos que o Marco desenhou em
 * "material-do-marco/MARCO SURREAL AESTHETICS/elementos oriental/PEDRA E FOGO.png" (3000x3000)
 * e grava tools/faixa-pedra-fogo/pedra-fogo.json.
 * Trecho para o browser_run_code_unsafe do Playwright (usa o potrace.js no navegador).
 * Cada recorte = [x, y, largura, altura, opções] na imagem original; o desenho é recortado justo depois.
 * Opções (em px da imagem original):
 *   escala: traça o recorte ampliado (mais detalhe nas pontas finas);
 *   alphamax/opttolerance: parâmetros do Potrace (alphamax baixo = mais cantos vivos, menos arredondado);
 *   suave: desfoque antes de separar tinta e papel, para limpar a borda serrilhada;
 *   oco: a peça maior (a pedra de trás) vira só um contorno com essa espessura, e as
 *        bolinhas dela, que no desenho são furos, viram bolinhas cheias dentro do vazado;
 *   folga: afina as outras peças (a pedrinha da frente), abrindo mais a linha entre as duas;
 *   ponta: comprimento do trecho em que cada ponta solta do traço vai afinando até virar um fio;
 *   pontaMin: meia largura mínima da ponta afinada (para ela não sumir);
 *   pontaD: meia largura mínima, no esqueleto, para contar como ponta (descarta galhinhos da borda);
 *   agulha: fração final do trecho da ponta em que até esse mínimo cai a zero (ponta em bico);
 *   abre: alarga os vazados de dentro (bolinhas e linha entre as pedras) nessa medida;
 *   engrossa: soma essa espessura na borda de tudo (antes das pontas);
 *   afina: tira essa espessura da borda de tudo (deixa o traço mais fino).
 */
async (page) => {
  const ARQ = '/projects/sandbox/Portf-lio/material-do-marco/MARCO SURREAL AESTHETICS/elementos oriental/PEDRA E FOGO.png';
  // pedra: igual ao desenho (cheia, a pedrinha separada pela linha clara), contorno suave do Potrace.
  // (as opções oco/folga e abre, testadas e não aprovadas pelo Marco, ficam disponíveis mas sem uso)
  // fogo: igual ao desenho do Marco, sem engrossar, afinar nem mexer nas pontas; só vetorizado
  // (em 2x e com tolerância baixa, para o contorno seguir o traço dele de perto).
  // (as opções engrossa/ponta/pontaD/pontaMin/agulha foram testadas e ficam disponíveis, sem uso)
  const PEDRA = { alphamax: 1.0, opttolerance: 0.4 }, FOGO = { escala: 2, alphamax: 0.8, opttolerance: 0.2 };
  const RECORTES = {
    pedraM1: [150, 380, 1300, 850, PEDRA], pedraM2: [1450, 380, 1300, 850, PEDRA],
    fogoM1: [100, 1400, 1320, 900, FOGO], fogoM2: [1420, 1400, 1250, 800, FOGO]
  };
  for (const p of page.context().pages()) if (p !== page) await p.close();
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  await page.route('https://trace.test/**', (route) => {
    const u = route.request().url();
    if (u.endsWith('/a.png')) return route.fulfill({ path: ARQ, contentType: 'image/png' });
    if (u.endsWith('/potrace.js')) return route.fulfill({ path: '/projects/sandbox/.preview/potrace-js/potrace.js', contentType: 'application/javascript' });
    return route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body><script src="/potrace.js"></script></body></html>' });
  });
  await page.goto('https://trace.test/');
  const dlP = page.waitForEvent('download', { timeout: 300000 });
  const info = await page.evaluate(async (RECORTES) => {
    const im = new Image(); im.src = '/a.png'; await im.decode();
    // transformada de distância (Felzenszwalb): para cada ponto marcado, a distância até o ponto não marcado mais perto
    function edt(m, W, H) {
      const INF = 1e12, f = new Float64Array(Math.max(W, H)), o = new Float64Array(W * H);
      const dt1 = (len, get, set) => {
        const v = new Int32Array(len), z = new Float64Array(len + 1); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
        for (let q = 0; q < len; q++) f[q] = get(q);
        for (let q = 1; q < len; q++) {
          let s; do { const p = v[k]; s = ((f[q] + q * q) - (f[p] + p * p)) / (2 * q - 2 * p); if (s <= z[k]) k--; else break; } while (k >= 0);
          k++; v[k] = q; z[k] = s; z[k + 1] = INF;
        }
        k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; set(q, (q - v[k]) * (q - v[k]) + f[v[k]]); }
      };
      for (let i = 0; i < W * H; i++) o[i] = m[i] ? INF : 0;
      for (let xx = 0; xx < W; xx++) dt1(H, (q) => o[q * W + xx], (q, val) => { o[q * W + xx] = val; });
      for (let y = 0; y < H; y++) dt1(W, (q) => o[y * W + q], (q, val) => { o[y * W + q] = val; });
      for (let i = 0; i < W * H; i++) o[i] = Math.sqrt(o[i]);
      return o;
    }
    // separa em grupos ligados (4 vizinhos) os pontos com m[i] === val; devolve o número do grupo de cada ponto
    function grupos(m, val, W, H) {
      const g = new Int32Array(W * H).fill(-1), tam = [], borda = [], pilha = new Int32Array(W * H);
      let n = 0;
      for (let s = 0; s < W * H; s++) {
        if (m[s] !== val || g[s] >= 0) continue;
        let top = 0, t = 0, b = false; pilha[top++] = s; g[s] = n;
        while (top) {
          const i = pilha[--top], x = i % W, y = (i / W) | 0; t++;
          if (x === 0 || y === 0 || x === W - 1 || y === H - 1) b = true;
          for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1])
            if (j >= 0 && m[j] === val && g[j] < 0) { g[j] = n; pilha[top++] = j; }
        }
        tam.push(t); borda.push(b); n++;
      }
      return { g, tam, borda };
    }
    const out = {}, log = [];
    for (const [nome, [rx, ry, rw, rh, op]] of Object.entries(RECORTES)) {
      const E = op.escala || 1, W = rw * E, H = rh * E;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      if (op.suave) x.filter = `blur(${op.suave}px)`;
      x.imageSmoothingQuality = 'high'; x.drawImage(im, rx, ry, rw, rh, 0, 0, W, H); x.filter = 'none';
      const d = x.getImageData(0, 0, W, H); let m = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) m[i] = (d.data[i * 4] + d.data[i * 4 + 1] + d.data[i * 4 + 2]) / 3 < 128 ? 1 : 0;
      if (op.engrossa) {
        // engrossa o traço por igual (antes de afinar as pontas, para elas continuarem finas)
        const papel = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) papel[i] = m[i] ? 0 : 1;
        const Dp = edt(papel, W, H); for (let i = 0; i < W * H; i++) if (!m[i] && Dp[i] <= op.engrossa * E) m[i] = 1;
      }
      if (op.afina) { const D = edt(m, W, H); for (let i = 0; i < W * H; i++) if (m[i] && D[i] <= op.afina * E) m[i] = 0; }
      if (op.ponta) {
        // Pontas finas: acha o "esqueleto" do traço (a linha do meio), as pontas soltas dele e,
        // num trecho de comprimento op.ponta a partir de cada ponta, estreita o traço aos poucos
        // até virar um fio. O resto do desenho não muda.
        const sk = m.slice(), nb = (i) => [i - W, i - W + 1, i + 1, i + W + 1, i + W, i + W - 1, i - 1, i - W - 1].map((j) => sk[j] || 0);
        let vivos = []; for (let i = 0; i < W * H; i++) { const xx = i % W, y = (i / W) | 0; if (sk[i] && xx > 0 && y > 0 && xx < W - 1 && y < H - 1) vivos.push(i); }
        for (let mudou = true; mudou;) {   // afinamento de Zhang-Suen
          mudou = false;
          for (const passo of [0, 1]) {
            const tira = [];
            for (const i of vivos) {
              if (!sk[i]) continue;
              const p = nb(i), b = p.reduce((s, v) => s + v, 0); if (b < 2 || b > 6) continue;
              let a = 0; for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) a++; if (a !== 1) continue;
              if (passo === 0 ? (p[0] * p[2] * p[4] || p[2] * p[4] * p[6]) : (p[0] * p[2] * p[6] || p[0] * p[4] * p[6])) continue;
              tira.push(i);
            }
            if (tira.length) mudou = true; for (const i of tira) sk[i] = 0;
          }
          vivos = vivos.filter((i) => sk[i]);
        }
        const D = edt(m, W, H), L = op.ponta * E;
        // Ponta do esqueleto = ponto com um único grupo de vizinhos em volta (a linha só segue para um lado).
        // Os "galhinhos" falsos que o esqueleto solta na borda do traço terminam colados na borda (D pequeno);
        // a ponta de verdade fica no meio da bolinha da ponta, longe da borda. Fica só quem tem D >= op.pontaD.
        const pontas = [];
        for (const i of vivos) {
          const p = nb(i); let a = 0; for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) a++;
          if (a === 1 && p.reduce((s2, v) => s2 + v, 0) <= 3 && D[i] >= (op.pontaD || 8) * E) pontas.push(i);
        }
        // distância andando por dentro da tinta, a partir das pontas (só até L), e de qual ponta veio
        const G = new Float32Array(W * H).fill(Infinity), dono = new Int32Array(W * H).fill(-1), fila = [];
        pontas.forEach((i, k) => { G[i] = 0; dono[i] = k; fila.push(i); });
        for (let q = 0; q < fila.length; q++) {
          const i = fila[q]; if (G[i] > L) continue;
          for (const j of [i - 1, i + 1, i - W, i + W]) if (m[j] && G[j] > G[i] + 1) { G[j] = G[i] + 1; dono[j] = dono[i]; fila.push(j); }
        }
        // largura de referência de cada ponta = a maior meia largura no trecho que afina (o corpo do traço).
        // Com essa largura fixa, e não a do lugar, a bolinha redonda da ponta fica estreita demais e some:
        // a ponta fecha em bico.
        const ref = new Float32Array(pontas.length);
        for (let i = 0; i < W * H; i++) if (dono[i] >= 0 && G[i] < L && D[i] > ref[dono[i]]) ref[dono[i]] = D[i];
        for (let i = 0; i < W * H; i++) {
          if (!m[i] || !(G[i] < L)) continue;
          const t = G[i] / L, w = ref[dono[i]];        // t = 0 na ponta, 1 no fim do trecho
          // fica só a faixa do meio, cada vez mais estreita. O mínimo op.pontaMin (para a ponta não sumir)
          // vale até perto do fim; nos últimos op.agulha (fração do trecho) ele também cai a zero,
          // e a ponta fecha em bico.
          const minimo = (op.pontaMin || 0) * E * Math.min(1, t / (op.agulha || 1e-9));
          if (w - D[i] > Math.max(w * Math.pow(t, 0.8), minimo)) m[i] = 0;
        }
      }
      if (op.abre) {
        // Abre um pouco os vazados de dentro (as bolinhas e a linha entre as pedras), sem mexer na
        // silhueta de fora. A linha entre as pedras sai pela base; fechando a base com uma reta,
        // ela vira um furo como as bolinhas. Vazado de dentro = papel que não encosta na borda do recorte.
        let yb = 0, xa = W, xb = 0;
        for (let i = 0; i < W * H; i++) if (m[i]) { const xx = i % W, yy = (i / W) | 0; if (yy > yb) yb = yy; if (xx < xa) xa = xx; if (xx > xb) xb = xx; }
        const fech = m.slice();
        for (let yy = yb - 10 * E; yy <= yb; yy++) for (let xx = xa; xx <= xb; xx++) fech[yy * W + xx] = 1;
        const pp = grupos(fech, 0, W, H), dentro = new Uint8Array(W * H).fill(1);
        for (let i = 0; i < W * H; i++) if (pp.g[i] >= 0 && !pp.borda[pp.g[i]]) dentro[i] = 0;  // 0 = vazado de dentro
        const De = edt(dentro, W, H);
        for (let i = 0; i < W * H; i++) if (m[i] && De[i] <= op.abre * E) m[i] = 0;
      }
      if (op.oco) {
        const tinta = grupos(m, 1, W, H);
        const maior = tinta.tam.indexOf(Math.max(...tinta.tam));
        // furos (papel que não encosta na borda do recorte) que ficam dentro da pedra maior = as bolinhas dela
        const papel = grupos(m, 0, W, H), bolinha = new Uint8Array(papel.tam.length);
        for (let i = 0; i < W * H; i++) {
          const p = papel.g[i]; if (p < 0 || papel.borda[p] || bolinha[p]) continue;
          const xx = i % W;
          for (const j of [xx > 0 ? i - 1 : -1, xx < W - 1 ? i + 1 : -1, i - W, i + W])
            if (j >= 0 && j < W * H && tinta.g[j] === maior) { bolinha[p] = 1; break; }
        }
        const outras = new Uint8Array(W * H);
        for (let i = 0; i < W * H; i++) outras[i] = m[i] && tinta.g[i] !== maior ? 1 : 0;
        // silhueta: a pedra maior com o chão fechado embaixo (a pedrinha fica num vão aberto para baixo)
        let yBase = 0, xa = W, xb = 0;
        for (let i = 0; i < W * H; i++) if (tinta.g[i] === maior) { const xx = i % W, yy = (i / W) | 0; if (yy > yBase) yBase = yy; if (xx < xa) xa = xx; if (xx > xb) xb = xx; }
        const sil = new Uint8Array(W * H);
        for (let i = 0; i < W * H; i++) { const xx = i % W, yy = (i / W) | 0; sil[i] = tinta.g[i] === maior || (yy > yBase - op.oco && yy <= yBase && xx >= xa && xx <= xb) ? 1 : 0; }
        // tira o chão onde ele passaria do lado de fora da pedra (só fecha o vão entre os dois pés)
        const fundo = grupos(sil, 0, W, H);
        for (let i = 0; i < W * H; i++) if (fundo.g[i] >= 0 && !fundo.borda[fundo.g[i]]) sil[i] = 1;  // enche o miolo
        const D = edt(sil, W, H);
        const novo = new Uint8Array(W * H);
        for (let i = 0; i < W * H; i++) {
          const naBolinha = papel.g[i] >= 0 && bolinha[papel.g[i]];
          if (naBolinha) novo[i] = 1;                                  // bolinha cheia no vazado
          else if (sil[i] && D[i] <= op.oco) novo[i] = 1;               // contorno da silhueta
          else if (outras[i] && D[i] > op.oco + op.folga) novo[i] = 1;  // pedrinha da frente, solta do contorno
        }
        // a bolinha cheia não pode grudar no contorno: abre um respiro em volta dela
        const fora = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) fora[i] = papel.g[i] >= 0 && bolinha[papel.g[i]] ? 0 : 1;
        const Db = edt(fora, W, H);
        for (let i = 0; i < W * H; i++) if (fora[i] && Db[i] <= 12) novo[i] = 0;
        m = novo;
      }
      // tira as sujeirinhas (manchas pequenas) antes de medir a caixa, para não cortar as pontas finas
      { const t = grupos(m, 1, W, H); for (let i = 0; i < W * H; i++) if (m[i] && t.tam[t.g[i]] < 300 * E * E) m[i] = 0; }
      let x0 = W, y0 = H, x1 = 0, y1 = 0;
      const col = new Int32Array(W), row = new Int32Array(H);
      for (let i = 0; i < W * H; i++) if (m[i]) { col[i % W]++; row[(i / W) | 0]++; }
      x0 = 0; x1 = W - 1; y0 = 0; y1 = H - 1;
      while (!col[x0]) x0++; while (!col[x1]) x1--; while (!row[y0]) y0++; while (!row[y1]) y1--;
      const Q = 4; x0 = Math.max(0, x0 - Q); y0 = Math.max(0, y0 - Q); x1 = Math.min(W - 1, x1 + Q); y1 = Math.min(H - 1, y1 + Q);
      for (let i = 0; i < W * H; i++) { const v = m[i] ? 0 : 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
      x.putImageData(d, 0, 0);
      const CW = x1 - x0 + 1, CH = y1 - y0 + 1;
      const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; cv.getContext('2d').drawImage(c, x0, y0, CW, CH, 0, 0, CW, CH);
      // alphamax menor = cantos mais vivos (menos arredondado); opttolerance baixa = segue melhor o desenho
      Potrace.setParameter({ turdsize: 200 * E * E, alphamax: op.alphamax, opttolerance: op.opttolerance, optcurve: true, turnpolicy: 'minority' });
      Potrace.loadImageFromUrl(cv.toDataURL()); await new Promise((r) => setTimeout(r, 30)); await new Promise((r) => Potrace.process(r));
      const dd = (Potrace.getSVG(1).match(/ d="([^"]*)"/) || [, ''])[1];
      out[nome] = { w: CW, h: CH, d: dd, ...(E > 1 ? { escala: E } : {}) }; log.push(`${nome} ${CW}x${CH} ${dd.length}`);
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' })); a.download = 'p.json'; document.body.appendChild(a); a.click();
    return log.join(', ');
  }, RECORTES);
  const dl = await dlP;
  await dl.saveAs('/projects/sandbox/Portf-lio/tools/faixa-pedra-fogo/pedra-fogo.json');
  return info;
}
