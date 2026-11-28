# Faixas ornamentais

As faixas que separam as seções são SVGs em `assets/img/ornamento-*.svg`, gerados por `node tools/gerar-ornamentos.js`. Não edite os SVGs à mão.

## Peças e ordem
- Sequência: flor, S, fogoM1, SR, PEDRA_A, S, flor7, SR, fogoM2, S, PEDRA_B, SR.
- A faixa clara (`sequenciaCreme`) é a mesma sequência girada em 6 peças.
- As peças vêm dos desenhos do Marco, vetorizados com Potrace:
  - `tools/faixa-artes/` → `artes.json` (de `material-do-marco/MARCO SURREAL AESTHETICS/ARTES FAIXA SITE.png`)
  - `tools/faixa-elementos/` → `elementos.json`
  - `tools/faixa-pedra-fogo/` → `pedra-fogo.json` (de `PEDRA E FOGO.png`)
- **Fogo:** vetorização pura do desenho dele (`{ escala: 2, alphamax: 0.8, opttolerance: 0.2 }`), `h: 62`, cor de destaque. O Marco pediu "IGUALZINHO" ao desenho: não engrossar, afinar nem mexer nas pontas.
- **Pedra:** `PEDRA_TESTE = true` usa a pedra antiga (`pedra1`, h 50, a segunda cópia espelhada), só para ele comparar. Com `false` voltam as pedras desenhadas por ele (`pedraM1`, `pedraM2`). **Ainda não decidido** qual fica.

## Equilíbrio ótico
- `VAO = 26`: espaço visual entre peças, medido na tinta (borda a 3% da tinta), não na caixa.
- A altura de cada peça (`cy`) é a média entre o meio da caixa e o centro da tinta.
- As medidas ficam em `tools/faixa-medidas.json`, gravado por `tools/faixa-medir.js` (Playwright). Para medir: `FAIXA_PECAS=<arquivo>.json node tools/gerar-ornamentos.js`, depois rodar `faixa-medir.js`.

## Depois de mudar a largura do bloco
Atualize no `style.css` o `--ratio` (hoje `calc(1294 / 120)`) e a duração da animação (hoje 37s).

## Versões rejeitadas (não repetir)
- Fogo: `engrossa`, `ponta`/`pontaD`/`pontaMin`/`agulha`, `afina` e fogos desenhados pela IA.
- Pedra: vazada/oca (`oco`/`folga`) e `abre`.

## Aviso sobre os scripts de vetorização
Os scripts com Playwright (`vetorizar.js`, `faixa-medir.js`, `tools/fontes/*-template.js`) foram feitos para o ambiente do Kiro: usam caminhos absolutos (`/projects/sandbox/...`) e o `potrace.js` de uma pasta fora do repositório. Só servem para gerar de novo as peças; o site funciona sem eles. Em outro ambiente, ajuste os caminhos.
