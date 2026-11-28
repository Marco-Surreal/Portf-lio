/*
 * Mede cada peça da faixa para o equilíbrio ótico (ver "equilíbrio ótico" em gerar-ornamentos.js).
 * 1. FAIXA_PECAS=/projects/sandbox/.preview/faixa-pecas.json node tools/gerar-ornamentos.js
 * 2. rodar este trecho no browser_run_code_unsafe do Playwright -> grava tools/faixa-medidas.json
 * 3. node tools/gerar-ornamentos.js
 * Medidas em unidades da faixa (altura 120), com a peça na posição x = 0 e sem ajuste vertical.
 */
async (page) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  await page.route('https://medir.test/**', (r) => r.request().url().endsWith('/pecas.json')
    ? r.fulfill({ path: '/projects/sandbox/.preview/faixa-pecas.json', contentType: 'application/json' })
    : r.fulfill({ status: 200, contentType: 'text/html', body: '<html><body></body></html>' }));
  await page.goto('https://medir.test/');
  const dlP = page.waitForEvent('download', { timeout: 120000 });
  const log = await page.evaluate(async () => {
    const pecas = await (await fetch('/pecas.json')).json(), S = 8, out = {}, log = [];
    for (const [nome, p] of Object.entries(pecas)) {
      const W = Math.ceil(p.w * S), H = 120 * S;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${p.w} 120">${p.svg}</svg>`;
      const im = new Image(); im.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))); await im.decode();
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, W, H).data, col = new Float64Array(W);
      let A = 0, sy = 0, y0 = H, y1 = 0;
      for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 128) { const px = i % W, py = (i / W) | 0; A++; sy += py; col[px]++; if (py < y0) y0 = py; if (py > y1) y1 = py; }
      let acc = 0, tl = 0, tr = W - 1;
      for (let i = 0; i < W; i++) { acc += col[i]; if (acc >= 0.03 * A) { tl = i; break; } }
      acc = 0; for (let i = W - 1; i >= 0; i--) { acc += col[i]; if (acc >= 0.03 * A) { tr = i; break; } }
      const cy = ((y0 + y1) / 2 + sy / A) / 2 / S, r = (v) => Math.round(v * 100) / 100;
      out[nome] = { esq: r(tl / S), dir: r(p.w - (tr + 1) / S), cy: r(cy) };
      log.push(`${nome}: esq ${out[nome].esq} dir ${out[nome].dir} cy ${out[nome].cy}`);
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' })); a.download = 'm.json'; document.body.appendChild(a); a.click();
    return log.join('\n');
  });
  const dl = await dlP;
  await dl.saveAs('/projects/sandbox/Portf-lio/tools/faixa-medidas.json');
  return log;
}
