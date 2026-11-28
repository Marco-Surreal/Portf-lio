# Fontes e logo

## Logo
- `assets/img/logo-marco-surreal.svg` (vetor) e `logo-marco-surreal-face.svg` (só a face amarela das letras, usada no eco da animação).
- Vetorizadas a partir do desenho final do Marco, `material-do-marco/LOGO MARCO SURREAL/LOGO FINAL CONCERTO TUNEL.png`: silhueta, linhas do túnel e face amarela.
- As cores são as da versão anterior da logo (o PNG foi clareado só para facilitar a vetorização). Fundo transparente, sem brilho em volta.
- Scripts: `tools/logo/vetorizar-logo-final.js` e `tools/logo/montar-svg.js` (lê `tools/logo/trace-out.json`).

## Fontes próprias (`assets/fonts/`)

### SURREALES (títulos e subtítulos)
- Base: a SURREALES escolhida pelo Marco (`material-do-marco/FONTES SITE SURREAL/SURREALES.ttf`).
- O U Y, os números 2 5 6 8 9 0 e as minúsculas a b d e p q n v t r y o u foram trocados pelos desenhos dele (`MAIUSCULAS.png` e `números e minúsculas.png`).
- A espessura do traço foi uniformizada: as letras finas engordaram e as grossas afinaram um pouco, sem mudar o desenho. Script: `tools/fontes/surreales-final.js`.
- C, Ç, G e S foram ampliados para a mesma altura do O. Script: `tools/fontes/ajustar-redondas.js`.
- É limpa, sem distress. No site aparece sempre em maiúsculas (`text-transform: uppercase`).
- O nome MARCO SURREAL da barra superior usa a SURREALES.

### PRINTED BOY SURREAL (menus, filtros, botões, etiquetas)
- Proporções no estilo da Squid Boy: traço grosso e uniforme, pontas retas com cantos macios.
- Desgaste de tinta preta (borda gasta, lascas, poros e respingos), mais visível nos tamanhos grandes. Desalinhamento leve. Maiúsculas e minúsculas.
- É a única fonte do site com distress. Parâmetros da tinta em `tools/fontes/printed.js` (`amp .6, feat 22, rough .25, inward .65, chips 5, chipMax 24, pores 4, specks 5, sMax 8`).

### Geral
- Os `.woff` são as mesmas fontes comprimidas; é o que o site usa.
- As duas têm A–Z, a–z, números, pontuação, acentos do português (á à â ã é ê í ó ô õ ú ç) e a estrela ✦.
- São desenhos originais feitos em código (`tools/fontes/`), sem copiar contornos de outras fontes.
- Para trocar as fontes do site, edite o bloco "FONTES DO MARCO" no fim de `assets/css/style.css`.
