# Portf-lio — Marco Surreal (`@marcosurreal`)

Site-portfólio de tatuagem, design gráfico, ilustração e cerâmica. HTML, CSS e JavaScript puros, sem build.

## Documentos

- [Blueprint de arquitetura, direção de arte e animações](blueprint_completo_marco_surreal_fus_o_editorial_alien_template.md)
- [Pesquisa: fundamentos e conceito](docs/pesquisa_fundamentos_e_conceito.md)

## Estrutura

```text
index.html             Página inicial (vitrine): apresentação, amostras de loja, trabalhos e flashes, contato
loja/ trabalhos/ flashes/ produto/   Páginas internas (produto/?id=... mostra um produto)
tools/paginas/         FONTE das páginas: layout.html (topo, rodapé, sacola) + o conteúdo de cada página
tools/gerar-paginas.js Monta index.html e as páginas internas a partir de tools/paginas/
assets/css/style.css   Design system (tokens, tipografia, animações)
assets/js/data.js      CONTEÚDO EDITÁVEL: contatos, produtos, trabalhos e flashes
assets/js/commerce.js  Ponto de conexão com a futura plataforma de loja (Shopify/Nuvemshop)
assets/js/main.js      Menu, filtros, modal, sacola, flashes, formulário de contato
assets/img/            Faixas ornamentais em SVG (estilo Dayak / Bornéu)
tools/                 Gerador das faixas ornamentais
```

## Páginas

O site tem uma página inicial e quatro páginas internas:

- **Inicial (`index.html`):** apresentação, uma amostra de cada área com um botão para a página completa (3 produtos e 3 trabalhos), o flash book fechado (clicar abre a página dos flashes com o livro abrindo) e o contato.
- **`loja/`:** todos os produtos, com filtros por categoria. `loja/?categoria=ceramica` já abre filtrada. Clicar num produto abre a página dele.
- **`produto/?id=...`:** fotos, preço, detalhes, o botão de sacola e "Você também pode gostar" (até 3 produtos, primeiro os da mesma categoria). O link pode ser enviado direto para alguém.
- **`trabalhos/`:** todos os trabalhos, com filtros (Tatuagem, Design, Cerâmica).
- **`flashes/`:** o flash book completo.

O topo, o rodapé e a sacola são iguais em todas as páginas, e a sacola continua cheia quando se muda de página.
**Não edite os `.html` direto:** edite `tools/paginas/` e rode `node tools/gerar-paginas.js`.
Quantos itens aparecem nas amostras da inicial: `data-limite` em `tools/paginas/inicio.html`.

## Como preencher

Tudo fica em `assets/js/data.js`:

- **`config`:** texto de apresentação, e-mail, WhatsApp e redes. Link vazio não aparece no site.
- **Bio da abertura:** `apresentacao` (primeiro parágrafo, maior) e `bio` (lista de parágrafos menores). Os parágrafos de `bio` são texto de protótipo. Na linha de cima ficam a foto ILUSTRAÇÃO (ainda sem imagem), à esquerda, e a logo, à direita. Juntas elas têm a mesma largura do texto de baixo, que vai até embaixo, com os botões um pouco acima da base das imagens. Não há linha entre a logo e o texto. No celular a foto ILUSTRAÇÃO fica escondida. Em telas baixas (até 820px de altura) só o primeiro parágrafo de `bio` aparece.
- **`produtos`:** loja. Todos aparecem em `loja/`. `destaque: true` coloca o produto na amostra da página inicial (os 3 primeiros; no celular, 2 por vez, deslizando para o lado). Os botões de categoria da loja são criados a partir das categorias presentes. `preco: null` mostra "Preço a definir" e esconde o botão de compra. `demo: true` mostra o selo DEMO.
- **`trabalhos`:** portfólio. Todos aparecem em `trabalhos/`; os 3 primeiros com `destaque: true` vão para a página inicial. `produtoId` liga um trabalho a um produto da loja, como uma cerâmica à venda.
- **`flashes`:** `estado` pode ser `disponivel`, `reservado` ou `tatuado`. "Tenho interesse" preenche o contato. A seção não tem título (o nome FLASH BOOK já está na capa): só a explicação, tudo centrado no eixo do livro, sem moldura, com a textura de escamas do site aparecendo atrás. Não há botão "Ver todos os flashes", o espaço acima e abaixo do livro é menor e o livro é um pouco maior (página de até 470px). Na página inicial os flashes aparecem num **flash book** (protótipo): um livro com capa, páginas que viram em 3D (2 flashes por página no computador, 1 no celular) e contracapa. Para passar: clicar na página da direita (avança) ou da esquerda (volta), setas abaixo do livro, setas do teclado ou arrastar no celular.
- **Contato:** formulário geral (tatuagem, design, ilustração ou outro). Obrigatórios: nome, e-mail e mensagem. Opcionais: tipo de pedido, cidade e WhatsApp. "Onde no corpo" e "Tamanho" só aparecem quando "Tatuagem" é escolhido. `?tipo=tatuagem` e `?flash=` preenchem o formulário. O envio vai direto para o e-mail pelo [FormSubmit](https://formsubmit.co) (gratuito). Na primeira mensagem o FormSubmit manda um e-mail de ativação para `config.email`: é preciso clicar nele. Depois da ativação ele manda um código; coloque em `config.formulario` para o endereço não aparecer no código do site. Se o envio falhar, o site oferece abrir o e-mail.
- **Fotos:** coloque em `assets/img/` e preencha `imagem` (ou `imagens`).
- **Faixas ornamentais:** `assets/img/ornamento-*.svg`, geradas por `node tools/gerar-ornamentos.js`.

## Pendências conhecidas

- **Loja:** sem plataforma conectada, "Finalizar compra" avisa que é demonstração e não cria pedido (`commerce.js`).

## Visualizar

Abra `index.html` no navegador ou rode um servidor estático na pasta (ex.: `npx serve .`).

## Fontes e logo
- **Logo:** `assets/img/logo-marco-surreal.svg` (vetor) e `logo-marco-surreal-face.svg` (só a face amarela das letras, usada no eco da animação). Vetorizadas a partir do desenho final do Marco, `LOGO MARCO SURREAL/LOGO FINAL CONCERTO TUNEL.png` (branch `main`): silhueta, linhas do túnel e face amarela. As cores são as da versão anterior da logo (o PNG foi clareado só para facilitar a vetorização). Fundo transparente, sem brilho em volta. Scripts em `tools/logo/` (`vetorizar-logo-final.js` e `montar-svg.js`).
- **Fontes próprias** em `assets/fonts`:
  - `SURREALES.ttf`: títulos e subtítulos. Base: a SURREALES escolhida pelo Marco (`FONTES SITE SURREAL/SURREALES.ttf`, branch `main`). O U Y, os números 2 5 6 8 9 0 e as minúsculas a b d e p q n v t r y o u foram trocados pelos desenhos novos dele (`MAIUSCULAS.png` e `números e minúsculas.png`). Depois a espessura do traço foi uniformizada em todas as letras: as finas engordaram e as grossas afinaram um pouco, sem mudar o desenho. Script: `tools/fontes/surreales-final.js`.
  - C, Ç, G e S foram ampliados para a mesma altura do O (letras redondas passam um pouco da linha, como o O). Antes o C era 2,5% mais baixo e G e S 3,6%. Script: `tools/fontes/ajustar-redondas.js`.
  - O nome MARCO SURREAL da barra superior usa a SURREALES.
  - A SURREALES é limpa, sem distress. No site ela aparece sempre em maiúsculas (`text-transform: uppercase`), para ficar legível em qualquer tela.
  - `PRINTED BOY SURREAL.ttf`: menus, filtros, botões e etiquetas pequenas (categorias, status, preços). Proporções no estilo da Squid Boy (traço grosso e uniforme, pontas retas com cantos macios), desgaste de tinta preta (borda gasta e irregular, lascas, poros e respingos; aparece mais nos tamanhos grandes e fica limpo nos pequenos) e desalinhamento leve. Tem maiúsculas e minúsculas. É a única fonte do site com distress.
  - Os arquivos `.woff` (`SURREALES.woff` e `printed-boy-surreal.woff`) são as mesmas fontes comprimidas, usadas pelo site.
  - Ambas têm A–Z, a–z, números, pontuação, acentos do português (á à â ã é ê í ó ô õ ú ç) e a estrela ✦.
- As duas são desenhos originais feitos em código (`tools/fontes/`), sem copiar contornos de outras fontes.
- Para trocar as fontes do site, edite o bloco "FONTES DO MARCO" no fim do `style.css`.
