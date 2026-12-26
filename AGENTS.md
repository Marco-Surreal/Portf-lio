# AGENTS.md — instruções para qualquer IA que trabalhar neste repositório

Leia este arquivo inteiro antes de mudar qualquer coisa. Ele resume o projeto, as regras do Marco e as decisões já tomadas, para você não refazer o que ele já recusou. O formato segue a convenção [AGENTS.md](https://agents.md/).

## Quem é o dono
- **Marco Surreal** (nunca "Marcos"). Tatuador, designer gráfico, ilustrador e ceramista. Instagram `@marcosurreal`.
- Fala português do Brasil. Responda em **português simples e direto**, passo a passo, sem jargão. Ele não é programador.
- Ele quer coisas **básicas e diretas**. Não faça muitas perguntas; quando der, faça e mostre. Não complique.
- Ele não tem editor nem terminal: mostre o resultado com capturas de tela, ou mande para o GitHub e passe o link.

## O projeto
- Site estático: HTML, CSS e JavaScript puros. **Sem framework, sem build, sem dependências novas.**
- Publicado no GitHub Pages: https://marco-surreal.github.io/Portf-lio/ (o Pages atualiza 1 a 2 minutos depois do push).
  - **O Pages publica a branch `feat/site-e-pesquisa`, não a `main`.** Fluxo combinado com o Marco: cada mudança vai num PR, é mesclada na `main` na hora e a `feat/site-e-pesquisa` avança até a `main` (só avanço, sem forçar), para ele ver no iPhone logo em seguida.
  - Os links do CSS e do JS levam `?v=<código do arquivo>` (gerado por `tools/gerar-paginas.js`), para o Safari do iPhone não usar arquivo antigo guardado. Por isso, depois de mudar CSS ou JS, sempre rode o gerador.
- Estrutura de pastas e como preencher o conteúdo: veja o [README](README.md).

## Como trabalhar no código
- **Páginas:** a fonte fica em `tools/paginas/` (`layout.html` + `inicio`, `loja`, `produto`, `trabalhos`, `trabalho`, `flashes`). Depois de editar, rode `node tools/gerar-paginas.js`. **Nunca edite os `.html` gerados** (`index.html`, `loja/index.html` etc.): a próxima geração apaga a mudança.
  - Marcadores do layout: `{{RAIZ}}` (caminho até a raiz do site, para arquivos: `assets/`, `conteudo/`), `{{INICIO}}` (caminho até a inicial da mesma língua, para links entre páginas e `#topo`/`#contato`), `{{PAGINA}}`, `{{RODAPE}}`, `{{LANG}}`, `{{LINGUA}}`, `{{LINGUAS}}` (o planeta com a lista de línguas) e `{{ALTERNATES}}` (hreflang). O `body` recebe `data-pagina`, `data-raiz`, `data-inicio` e `data-lingua`.
  - `rodapeClaro` no gerador liga o rodapé claro (`footer--claro`) em loja, produto e flashes.
- **Línguas (PT, EN, ES):** o gerador monta cada página três vezes: português na raiz, inglês em `en/` e espanhol em `es/` (todas geradas; não edite). As pastas internas têm o mesmo nome nas três (`en/loja/`, `es/trabalho/?id=`).
  - Textos fixos das páginas: `tools/paginas/traducoes.json` (chave = o texto em português, igual ao da página; troca texto inteiro de elemento ou valor inteiro de atributo; chave com `<` troca o trecho exato). O gerador avisa chave sem uso. **Texto novo numa página precisa de tradução lá.**
  - Textos fixos do JS: `TEXTOS` e `t('texto em português')` no começo do `main.js`. **Texto novo no `main.js` vai com `t()` e com a tradução em `TEXTOS`.** Links entre páginas no JS usam `INICIO`; arquivos usam `RAIZ`/`caminho()`.
  - Conteúdo: o campo `X_en` / `X_es` ao lado de `X` (ex.: `titulo_en`, `texto_es` nos blocos, `valor_en` na ficha) entra no lugar de `X` na língua da página (`traduzir()` no `data.js`); vazio = português. Cada campo traduzível está no `.pages.yml` como "em inglês" / "em espanhol". A linha "Tipo" da ficha vira `t.tipo` (achada pelo nome em português, antes da tradução).
  - Preço sempre em real, no formato brasileiro. O assunto do e-mail do formulário ganha "(EN)" ou "(ES)" quando vem de outra língua.
- **Conteúdo:** fica em `conteudo/*.json` (textos-e-contatos, produtos, trabalhos, flashes). O Marco edita esses arquivos sozinho pelo painel **Pages CMS** (app.pagescms.org), configurado em `.pages.yml`. Guia dele: [docs/como-editar-o-site.md](docs/como-editar-o-site.md).
  - `assets/js/data.js` busca os JSON e arruma o que o painel salva (preço vazio → `null`, código vazio → id gerado, `detalhes`/`ficha` de lista `{campo, valor}` para objeto, foto com `/` no começo). Entrega em `window.SITE_DADOS` (Promise); `main.js` roda dentro do `.then`.
  - **Campo novo no conteúdo precisa ir também para `.pages.yml`**, senão o Pages CMS apaga o campo ao salvar. Não ponha no painel campo que o site não usa.
  - Fotos enviadas pelo painel vão para `assets/img/fotos/`.
  - Por causa do `fetch`, o site precisa de servidor (GitHub Pages ou `npx serve .`); `file://` não carrega o conteúdo.
- **`main.js`:** cada parte só roda se o elemento existir na página (o mesmo arquivo serve todas as páginas). Funções auxiliares: `caminho()`, `linkProduto()`, `productCard()`, `linkTrabalho()`, `workCard()`, `flashPage()`.
- **Celular:** é o mesmo site, com blocos `@media` no `style.css` (640px, 700px, 860px, 960px). **Mudança só para celular vai só dentro dos `@media`**, para não alterar o computador.
- **Faixas ornamentais:** geradas por `node tools/gerar-ornamentos.js`. Detalhes e versões rejeitadas em [docs/faixas-ornamentais.md](docs/faixas-ornamentais.md).
- **Fontes e logo:** [docs/fontes-e-logo.md](docs/fontes-e-logo.md).
- **Processo:** pedido do Marco: registrar a criação do site para mostrar depois. A cada rodada, acrescente uma etapa em [docs/processo-do-site.md](docs/processo-do-site.md) com 1 a 3 capturas leves (WebP) em `docs/processo/`.

### Conferir antes de cada commit
```bash
python3 -c "s=open('assets/css/style.css').read();print(s.count('{'),s.count('}'))"   # os dois números iguais
node -e "new Function(require('fs').readFileSync('assets/js/main.js','utf8'))"        # sem erro
node tools/gerar-paginas.js                                                           # gera PT, en/ e es/; avisa tradução sem uso
```
Teste no navegador (computador 1440px e celular 390px) antes de dizer que está pronto.

## Regras do Marco (não quebrar)
- **Não invente** bio, produtos, preços ou nomes. Itens de exemplo usam "[Nome do flash]", "[Título do trabalho]" ou `demo: true`.
- **Não crie função falsa** (botão que finge fazer algo). Se algo não funciona de verdade, o site avisa.
- **Frases proibidas:** "A agulha, o grid e o barro", "Três ofícios irreversíveis", "Onde a arte encontra a matéria", "Transformando ideias em realidade". Evite slogans desse tipo.
- **Não aumente o espaço acima das faixas ornamentais.**
- **O fundo é o padrão de escamas (seigaiha) liso.** Não troque.
- **Mudanças pequenas, uma de cada vez.** Nada de refatorar ou acrescentar coisa que ele não pediu; sugira e espere.
- No momento ele está pensando **só na estrutura**. Textos e imagens ele vê depois.

## Decisões já tomadas
- **Páginas ("meio-termo"):** inicial com amostras (3 produtos; 9 trabalhos em grade 3 × 3, 8 no tablet e no celular para não sobrar um sozinho; o flash book de verdade, que dá para folhear ali mesmo; contato) + páginas `loja/`, `produto/?id=`, `trabalhos/`, `trabalho/?id=`, `flashes/`.
- **Menu (rodada 63):** MARCO SURREAL (SURREALES) à esquerda, depois Início | Loja | Trabalhos | Flashes | Sobre. O Sobre tem Instagram, e-mail e WhatsApp; o rodapé (`#contato`) também.
- **Rodada 59 (referência do site da Nellie Lindnér, `material-do-marco/site referencia 2.html`):** a inicial abre com a capa na tela inteira (logo, título "Tatuador & artista multidisciplinar", texto curto com pílulas que levam a `trabalhos/?filtro=`), com vídeo atrás (campo "Vídeo da capa", `video_capa`; vazio = passam as capas dos trabalhos). Barra transparente em cima da capa. Margens menores e imagens mais juntas em todo o site. As 3 imagens do topo antigo saíram. As faixas continuam.
- **Rodada 60:** título da capa menor, com o & grande em ocre atrás; texto da capa em duas linhas na PRINTED BOY, minúsculas. Sobre e Contato em seções separadas no fim da inicial: Sobre com foto grande à esquerda (`foto_sobre`) e lista de fatos (`sobre_fatos`); Contato embaixo. Trabalhos da inicial sorteados a cada visita, uma área de cada vez. Espaços com uma unidade só (`--u`). Princípios de diagramação usados: [docs/diagramacao.md](docs/diagramacao.md) (resumo de "Mastering Graphics", Jan V. White, em `material-do-marco/`).
- **Línguas:** pedido do Marco: site em português, inglês e espanhol, com a troca "bem sutil": um **ícone de planeta no fim do topo, à direita da sacola** (pedido dele), que abre a lista Português / English / Español. Sem bandeiras. O site sempre abre em português: as outras línguas são só opção (nada de redirecionar pela língua do navegador). Na versão PT, descrições e legendas dos projetos só em português; o inglês é o texto dele do Behance (sem o título repetido no começo) e o espanhol foi traduzido do português. Itens de exemplo (`[A PREENCHER]`) ficam sem tradução, para não sobrar tradução velha.
- **Cores:** loja, produto e flashes têm seção escura (verde `--bg-forest`), faixa clara e rodapé claro. Na página de flashes o livro é 8% menor.
- **Flashes:** estados DISPONÍVEL / RESERVADO / TATUADO e botão "Tenho interesse", que leva ao contato com o flash escrito na mensagem.
- **Flash book na inicial:** dá para folhear ali mesmo, com o livro do tamanho da amostra antiga, um pouco maior (`--pw` até 360px). Embaixo, dois botões (rodada 27, pedido dele): **"Ver maior"** leva a `flashes/?abrir=1`, onde o livro é maior, e **"Quero um flash"** leva ao contato (`#contato`). EN "See it bigger" / "I want a flash"; ES "Ver más grande" / "Quiero un flash". As folhas da inicial só baixam quando o livro chega perto da tela (IntersectionObserver, `fbAtivo`).
  - **Recusado:** o "Ver de perto" (tela cheia com zoom, rodada 25). Ele não quis; não volte com ele.
- **Flash book no celular:** o livro aparece **inteiro, aberto em duas páginas**, na largura da tela. Ele achou a página cortada (uma por vez) "podre" e sem cara de livro; não volte para uma página por vez.
  - Zoom só nas telas de toque: dois toques, pinça (até 3,5×) ou o botão da lupa; com zoom, um dedo arrasta. Sem zoom, um toque vira para o lado tocado e deslizar vira uma folha. Virar a folha volta o zoom.
  - Com zoom, o livro ocupa **a tela inteira abaixo do topo do site**, de ponta a ponta (rodada 27: ele marcou com uma linha vermelha até onde queria; a página cortada ficava pequena). Não abre outra tela: a `.fb-janela.is-zoom` é recortada nessa área (`clip-path`) com o fundo verde (`.fb-zoom-fundo`) por trás, a seção sobe por cima das faixas e do rodapé (`.fb-zoom-sobe`) e as setas e a dica ficam presas no pé da tela (`zPrende`). Dois toques põem a página tocada na largura da tela. A medida do livro (`zBase`) vem da posição dentro da `.fb-janela`, que não muda com o zoom.
  - No computador não tem zoom: a experiência lá ele aprovou.
- **Cards dos trabalhos:** a faixa "Ver projeto" é verde-escura (`--bg-forest`). O amarelo lembrava etiqueta de liquidação.
- **Flash book:** **folhas montadas** (`assets/img/flashbook/folha-XX.jpg`, `tamanho: "pagina"`), com as 102 artes do carrossel "muitas arts 2026" (PSD do Marco), **3 ou 4 artes por folha** (28 folhas), **sempre o mesmo número nas duas páginas da dupla** (ele achou desequilibrado 4 de um lado e 2 do outro, ou as panteras sozinhas numa folha) e **o mínimo de espaço vazio** (ele marcou os buracos e não quer).
  - Ele **não quer grade**: as artes ficam encaixadas pelo contorno, levemente giradas, como no carrossel (script `fb_folhas6.py` na pasta de trabalho do agente, fora do repositório).
  - As **artes detalhadas que ele listou ficam grandes** (1 ou 2 grandes por folha); **as outras também não podem ficar pequenas** (ele reclamou quando diminuíram). As duas onças ficam em folhas diferentes.
  - **Favoritas dele:** folhas 2, 6, 8, 10 e 11 do carrossel. As artes delas abrem o livro.
  - **Capa dura:** placas de couro vermelho com filete dourado por baixo das folhas (a moldura do livro aberto). Fechado, a grossura aparece como camadas de folhas e a contracapa atrás da capa (sombras em degrau, aqui e na página inicial). **Não inclinar o livro em 3D** (ele achou bugado) e **sem listras claras na borda** (ficava "branco no branco"). Cada folha tem um contorno fino. **Sem sombra na virada**: a sombra perto da lombada ficava no meio da dupla e ele achou que parecia bug.
  - Setas duplas e arrasto longo viram 3 folhas em cascata; **segurar** o clique ou o dedo numa página ou seta vai passando folhas até soltar. As imagens das próximas 8 folhas são baixadas em segundo plano.
  - **Pares que ficam na mesma dupla aberta:** as duas panteras (mesma folha, mesmo tamanho), as duas onças, sol e lua (mesmo tamanho), flor rosa e flor azul. Duplas que ele curtiu: 3-4, 13-14 e 25-26 (da versão de 34 folhas). **A dupla das onças (11-12) segue a diagramação da versão de 34 folhas, a que ele elogiou** (ele não gostou da versão em espelho: onças pequenas). Tribais menores e do mesmo tamanho, onças maiores e com a mesma altura (`fb_onca3.py` + `fb_edita.py`). **Casais (onças, panteras, sol e lua, flores) sempre do mesmo tamanho**: ele já pediu várias vezes. Ele prefere pouco respiro entre as artes e não muitas folhas. A divisão das folhas está escrita à mão em `fb_folhas6.py` (PAGINAS), com o tamanho de cada arte (PESO). Ajustes pequenos (aumentar, diminuir, girar, arrastar uma arte) são feitos em `fb_edita.py`, que mexe só na arte pedida e deixa o resto da folha onde está.
  - **A diagramação agora é do Marco**: ele organiza as folhas num PSD leve (`Downloads/flash book - so desenhos.psd`, pranchetas de 1080x1440 só com os desenhos em PNG, sem papel) e o agente aplica o papel por cima (`fb_do_psd.py`, fora do repositório). Não refazer a diagramação por conta própria.
  - **Ordem das folhas:** a dupla 3-4 do PSD abre o livro, depois a 1-2, e o resto segue a ordem do PSD. Só a ordem da lista em `conteudo/flashes.json` mudou; cada arquivo continua com o número da prancheta (`folha-03.jpg` = "Folha 03"). Mudar a ordem sempre por duplas inteiras (ímpar + par seguinte), para não separar os casais.
  - **Celular:** uma página por vez, sempre à direita da lombada (`.fb--solo`): cada folha tem só a frente, o verso é papel em branco, e a folha que vira some pela lombada.
  - **Clique:** o lado do clique decide (metade direita avança, esquerda volta; no celular, a borda esquerda volta). Clicar rápido várias vezes durante a animação continua virando.
  - **Capa e contracapa:** moldura dourada **D3**, escolhida pelo Marco: filetes duplos levemente ondulados (barroco), uma espiral grossa em cada canto e, no meio de cada lado, uma meia-lua com uma espiralzinha. É um SVG dentro do `style.css` (`.fb-cover__frame`), gerado por `moldura_tribal.py` (pasta do agente, fora do repositório). A moldura fica perto da borda do couro e o título FLASH BOOK tem `--pw * 0.21`. **Não mexer nos filetes (as bordas) sem ele pedir.** Recusados: a moldura com olho em cima e sol embaixo ("fora do tema"), as opções A/B/C e, na D, a lança com ganchos no meio e os espinhos. Couro um pouco mais escuro e avermelhado. A contracapa tem a arte tribal de olhos do Marco (`assets/img/flashbook/contracapa.webp`, feita do flash-044: só o preto da arte, em dourado como o título), o nome na fonte SURREALES (dourado como o título e da largura do corpo do desenho) e **sem o @** (ele pediu para tirar), centralizados na moldura; o desenho anda 2,4% para a direita para o olho do meio ficar no eixo (a lombada fica à direita no computador e à esquerda no celular).
  - Papel velho com o tratamento do carrossel (Edge Stain, Texture multiplicar, Highlight tela 20%) já está na imagem da folha. **Sem sombra nas folhas** (ele achou tosca).
  - Virada de 0,6 s (ele quer passar rápido). As folhas longe da dupla aberta não são desenhadas e as imagens são baixadas em segundo plano (`fbPerto` e `fbFila` em `main.js`).
  - Os tamanhos "folha" (uma arte) e "pequena" (até 3 por folha) continuam funcionando para flashes soltos.
- **Trabalhos com página própria (`trabalho/?id=`), como no Behance:** os 7 projetos de design do Behance dele (Festival Jardim Elétrico, Medicinas do Tempo, Minha Mãe Mandou…, Imersões Gráficas, Marco Surreal, Projeto de TCC, Lâmpada Mágica) entraram com os textos dele e as imagens na ordem do Behance (`importa_behance.py`, pasta do agente, lê o projeto salvo do Behance).
  - No conteúdo: `blocos` (cada bloco = uma linha: `imagens` lado a lado com a mesma altura, `video` + `formato` e/ou `texto`) e `behance` (botão "Ver no Behance"). O `Tipo` da ficha aparece no card no lugar da categoria. Card com blocos leva à página; sem blocos, abre a janela de detalhes como antes.
  - Linha com mais de 4 fotos: o `main.js` divide em sublinhas de até 4 (`.wp-sub`). No computador elas somem (`display: contents`) e fica uma linha só; no celular cada sublinha vira uma linha e todas as fotos têm a mesma altura (`--r`, `--wp-soma`, `--wp-vaos`).
  - Fotos importadas em `assets/img/fotos/trabalhos/<projeto>/NN-LARGURAxALTURA.webp`: a medida no nome deixa a página reservar o espaço certo antes de a foto carregar. Foto enviada pelo painel sem a medida no nome também funciona (a linha se ajusta quando ela carrega).
  - Tela da página: verde-limão `#EDFFBD`, o fundo que ele usa em todos os projetos no Behance, sobre a textura de escamas do site. Vídeos do Behance (player da Adobe) e o comparador antes/depois (Juxtapose) entram como link no campo vídeo.
  - Capas de Medicinas do Tempo e Marco Surreal: no Behance são PNG transparente; aqui ficam sobre o papel velho do flash book (as mesmas camadas True Grit do carrossel), com o desenho maior (Medicinas 92%, Marco Surreal 96% do quadrado) e a mancha escura dos cantos fraca (`mancha=100`; ele achou a vinheta do flash book marcada demais aqui), feitas por `capa_sobre_papel()` em `papel_capa.py` (pasta do agente, usado pelo `importa_behance.py`). Cada capa continua um arquivo só.
  - Capa do Jardim Elétrico: o quadrado de cima do cartaz, para o lettering "Festival Jardim Elétrico" aparecer inteiro (pedido dele). As outras capas usam o quadrado do meio.
  - Sombra do hover nas 4 imagens do topo da inicial: mais leve que a das outras imagens (`.hero .tilt.is-hover`), pedido dele.
  - Anos: só os que aparecem nos textos dele ou nas datas dos arquivos das pastas do projeto (`D:\AS PRODUÇÕES\TRABALHOS DESIGN`). O do Marco Surreal ficou vazio.
- **Tatuagens nos trabalhos (rodadas 27 e 28):** 24 tatuagens, cada uma com página própria (`tattoo-<nome>`), vindas das fotos que ele marcou como favoritas em `D:\midias celulares\Tatuagens\PARA PORTIFA\POR TATUAGEM` (as com "aaaa" no nome não são favoritas). Os exemplos vazios `t01` e `t02` saíram. **As tatuagens de 2026 ainda vão chegar** (ele vai mandar).
  - **Carrossel (rodada 28):** ele não gostou do jeito Behance para tatuagem. A tatuagem sem fotos de processo tem **um carrossel só**, como post do Instagram: uma foto por vez em 4:5 (960×1200), passa com o dedo, setas (só no computador), pontos e teclado; contador "1/4" no canto. É um bloco com `carrossel: true` (campo "Mostrar as fotos em carrossel" no painel). Só a primeira foto baixa de cara.
  - **Pranchetas (blocos com data) só nas que têm processo:** 27 (**"Êxodo Verde"**, nome criado para "menino saindo da babilônia para ir pro mato"), 29 (Coração Sagrado) e 32 (Ondas, Mão e Espiral).
  - **Capa centrada na tatuagem** (ele achou as capas tortas). Recortes escolhidos olhando cada foto numa grade de 10% (`fb/r28/grade.py`). Fotos sem sentido ou repetidas saíram; cada carrossel alterna foto inteira, detalhe com zoom e outro ângulo.
  - **No máximo 5 ou 6 fotos da tatuagem pronta** por tatuagem.
  - **Okame e Hyottoko** (gueixa e cara de bigode, pastas 28 e 14) viraram **um projeto só** (pedido dele): `tattoo-okame-e-hyottoko`, capa com as duas lado a lado, do mesmo tamanho.
  - **Lobo Blast Over** (pasta 08, pedido dele): `tattoo-lobo-blast-over`, com "Técnica: Blast over" na ficha.
  - **Tratamento sutil, foto a foto (rodada 29), a "última chance" que ele deu:** ele odiou o da rodada 28 (contraste, textura e luz altos demais, "perdeu a naturalidade") e achou o da 27 amador. O jeito dele postar no Instagram: edição básica e profissional, equilibrando cores, quase sem mexer em contraste e textura, às vezes nitidez, e temperatura levemente quente quando a foto está branca demais. Então cada foto é medida inteira e recebe só o que precisa (várias não recebem nada): cor equilibrada pelos brancos (no máximo 5%), um toque quente se há muito fundo branco e a pele ainda não está alaranjada, clareia de leve só foto escura, baixa um pouco a saturação só se veio saturada demais, e nitidez fina da redução. **Nunca** curva de contraste, clareza, vinheta ou vibração. Script `tat_build29.py` (pasta do agente, `fb/r29/`), com os recortes de `tat_cfg28.py`. Se ele não gostar deste, ele mesmo vai tratar as fotos: aí use as que ele mandar, sem tratamento.
  - **Pasta das fotos dele organizada (rodada 29, pedido dele):** em cada pasta de `POR TATUAGEM`, ficam soltas só as fotos que estão no site; o resto foi para a subpasta `fora do site`. As pastas 07 e 20 (sem foto no site) não foram mexidas. Script `organiza.py` (`fb/r29/`, com `desfazer`).
  - **Visor (rodada 29):** clicar numa tatuagem não abre outra página: as fotos abrem grandes por cima, como um post do Instagram (carrossel à esquerda e texto à direita no computador; tela inteira no celular). Setas das laterais (no celular, botões embaixo) passam para a tatuagem anterior ou a próxima sem fechar. Fecha no X, no Esc, clicando fora ou no "voltar" do celular; o endereço ganha `#tatuagem=<id>`. As 3 com processo mostram todas as fotos com a legenda de cada etapa e o link "Ver o processo" para as pranchetas. A página `trabalho/?id=` continua (Ctrl+clique no card abre ela).
  - Fotos em `assets/img/fotos/trabalhos/tattoo-<nome>/` (`capa.webp` 800×800 e `NN-LxA.webp`). Numa mesma linha de prancheta, todas as fotos têm a mesma proporção (3:4), para os pares ficarem do mesmo tamanho.
- **Contato:** formulário **bem básico**, que ele pediu: nome, "E-mail ou WhatsApp" (um campo só) e mensagem. Sem "sobre o que é", sem campos extras. Envio pelo FormSubmit (`https://formsubmit.co/ajax/<e-mail ou código>`) direto para o e-mail dele. Ele **não faz cerâmica sob encomenda**: o contato é para tatuagem, design e ilustração.
- **Loja (vendas de verdade, ainda não ligada ao site):** Nuvemshop (https://marcosurreal.lojavirtualnuvem.com.br, plano grátis, Nuvem Pago) faz pagamento, frete e pedidos. Produção sob demanda pela **YouDraw** (camisetas e quadros; ele quer pagar só quando vender). Adesivo: ver se a YouDraw faz; senão fica à parte. Frete: **frete grátis acima de um valor**, com parte do frete no preço; ele não quer enviar por conta própria nem ter estoque. A loja da Nuvemshop serve só de caixa: o visual dela está em `assets/css/nuvemshop.css` (importado no "CSS personalizado" do editor) e nas cores do layout, que também valem para a tela de pagamento. Plano futuro: ligar a sacola do site ao checkout pela Storefront API (precisa pedir a ativação à Nuvemshop; o ambiente do agente não acessa a Nuvemshop, então os testes são feitos pelo Marco no iPhone).
- **Hospedagem:** continuar no GitHub Pages com domínio próprio (`.com.br`, R$ 40/ano no Registro.br). Blogspot não serve para este site.
- **Fontes:** SURREALES (títulos, limpa) e PRINTED BOY SURREAL (menus e botões, com desgaste). Não troque sem ele pedir.

## Contatos (já em `conteudo/textos-e-contatos.json`)
- E-mail: omarcosurreal@gmail.com
- WhatsApp: 62 98286-9136 (`5562982869136`)
- Instagram: https://www.instagram.com/marcosurreal/
- Behance: https://www.behance.net/marcomachado3
- Spotify: https://open.spotify.com/user/tonikow
- Pinterest: https://br.pinterest.com/marcosurreal/

## Pendente / em aberto
- **Pedra das faixas:** ele ainda não escolheu entre a pedra antiga (`PEDRA_TESTE = true`, atual) e as pedras desenhadas por ele (`false`).
- **FormSubmit:** precisa da ativação pelo e-mail que o FormSubmit manda na primeira mensagem. Depois, pôr o código no campo "Código do FormSubmit" (`formulario`) do painel.
- **Publicação:** o GitHub Pages ainda publica a partir de `feat/site-e-pesquisa`. O Marco precisa trocar para `main` em Settings → Pages (o acesso da IA não tem permissão). Enquanto isso, o que ele salvar no painel (na `main`) não aparece no site.
- **Loja:** sem plataforma de pagamento conectada (`commerce.js`); "Finalizar compra" só avisa que é demonstração.
- **Celular:** o próximo foco do Marco é ajustar a versão de celular.
- Ideias sugeridas e ainda não respondidas: ordenar a loja, selo de esgotado, "Tenho interesse" em cada flash, carimbo de estado nas páginas do flash book, fotos reais.
- Textos, fotos, nomes de produtos e flashes ainda são provisórios. Os trabalhos de design e de tatuagem já são reais (os nomes das tatuagens são provisórios, criados pelo agente); os de cerâmica ainda são exemplos (fora da página inicial).

## Documentos antigos (`docs/`)
`manifesto_design_system.md`, `blueprint_template_alien.md` e `pesquisa_fundamentos_e_conceito.md` foram escritos no começo do projeto. Use só como referência de estética. **Quando eles discordarem deste arquivo, vale este arquivo.** Exemplos: a pesquisa usa a frase proibida "A agulha, o grid e o barro" e o blueprint fala em cerâmica sob encomenda e paleta antiga.

## Material do Marco (`material-do-marco/`)
Desenhos, fontes, logo e referências que ele enviou. O site não usa estes arquivos direto: eles foram vetorizados para `assets/`. Não apague nem renomeie sem perguntar. A pasta `MARCO SURREAL AESTHETICS/elementos oriental/` tem imagens de referência baixadas da internet (bancos de imagem, Pinterest, ChatGPT), só para inspiração.

## Git
- A `main` é a única versão oficial e o painel salva nela. O GitHub Pages deve publicar a partir da `main`, pasta raiz (veja "Publicação" em Pendente).
- Para mudanças, crie uma branch, abra um pull request para a `main` e junte depois de testar.
- Commits em português, descrevendo a mudança (ex.: "Contato: formulário simples (nome, e-mail ou WhatsApp, mensagem)").
- Não force push, não apague histórico.

- **Rodada 61:** Sobre sem lista de fatos (só o texto refinado, com a cerâmica quente). Animações com um ritmo só (--ritmo, 1 s, sobe 40px): logo, capa e tudo que entra ao rolar.
- **Rodada 62:** o formulário de contato saiu (pedido do Marco). O rodapé é o Contato (`#contato`): e-mail, WhatsApp e redes. O código do formulário continua no main.js, mas só roda se o formulário existir. Trabalhos da inicial: só tatuagens, sorteadas. "Ver tudo" fica na mesma linha do título (Loja e Trabalhos).
- **Rodada 63:** textos claros em creme (`--creme`), não branco. Título da capa na PRINTED BOY em caixa alta. Ordem das áreas: tatuagem, cerâmica, design.
- **Rodada 64:** texto da capa escrito pelo Marco ("Desenhos de base tradicional, cores psicodélicas e conceitos surreais, aplicados a tatuagem, cerâmica e design"; no futuro entra pintura). O & fica atrás de "multidisciplinar". Botões do Sobre: WhatsApp, Instagram, E-mail (sem mostrar o endereço). Menu mais junto. "Ver tudo" na ponta da linha do título. Trabalhos da inicial menores, com mais espaço entre eles. Foto do Sobre maior (34rem).
- **Rodada 65:** o & desceu demais na 64; agora fica ao lado de "Tatuador" e só a ponta passa por trás de "multidisciplinar" (`top: -0.3em`). Título da capa 25% maior. Na inicial, Loja e Trabalhos usam a mesma margem e o mesmo vão (1,3rem), então as colunas ficam alinhadas; vão vertical de volta a 1rem.
- **Rodada 66:** capa mais junta (logo encosta no título, texto sobe). `--creme` um pouco mais claro (#EDE3C6) e o claro das faixas escuras no mesmo creme (era o branco do papel). Flash book: a capa fica 2px na frente das folhas da direita e a contracapa 2px atrás (placas a -6px), e as folhas embaixo da capa fechada ficam escondidas (`is-coberta`); no celular a página 1 piscava por cima da capa ao fechar.
- **Rodada 67:** texto da capa mais perto do título (`.capa-lead` com margem de -0,4rem; -0,25rem no celular).
- **Rodada 68:** & da capa dourado (gradiente igual ao do flash book) e 10% maior. Flash book na página dos flashes: no computador a roda do mouse aproxima até 150% dentro do espaço do livro (`fbLente`, acompanha o mouse, sai ao tirar o mouse); no celular mostra uma página por vez do tamanho da tela (`fbUma`, `fbook--uma`, o livro desliza com `is-ver-esq`/`is-ver-dir`). "Ver maior" (?abrir=1) espera as primeiras artes decodificarem antes de abrir, e as artes são decodificadas ao baixar (`img.decode()`), para a página não aparecer em branco no meio da virada.
- **Rodada 69:** & num dourado mais escuro (o topo claro não agradou) com sombra leve. Página de trabalhos com a ordem sorteada a cada visita. Lupa do mouse no flash book vai até 200%.
- **Rodada 70:** o Marco não gostou do & em degradê dourado (68 e 69): voltou ao ocre liso (`--accent-ochre`), com grão leve (SVG de ruído) e brilho suave. Não usar degradê dourado no &.
- **Rodada 71:** & no verde-oliva da logo, um pouco mais claro (#82943f; o da logo é #5c6a31), com o grão e brilho verde suave.
- **Rodada 72:** & mais claro, no tom do verde da logo: #99b34d, opacidade 1.
- **Rodada 73:** "cor do Marco Surreal" = o amarelo das letras da logo (#f1c233), não o verde. & nesse amarelo com degradê bem sutil (#f4ca45 → #f1c233 → #dcab24), grão leve e brilho suave.
