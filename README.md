# Marco Surreal — site (`@marcosurreal`)

Site-portfólio e loja de Marco Surreal: tatuagem, design gráfico, ilustração e cerâmica. HTML, CSS e JavaScript puros, sem framework e sem build.

- **No ar:** https://marco-surreal.github.io/Portf-lio/ (GitHub Pages; atualiza 1 a 2 minutos depois de cada push)
- **Quer mudar textos, fotos, produtos ou flashes sozinho?** Use o painel: [docs/como-editar-o-site.md](docs/como-editar-o-site.md).
- **Vai trabalhar com IA neste repositório?** Mande ela ler [`AGENTS.md`](AGENTS.md) primeiro. Ali estão as regras, as decisões já tomadas e o que está pendente.

## Pastas

```text
conteudo/                  CONTEÚDO EDITÁVEL (pelo painel): textos, contatos, produtos, trabalhos, flashes
.pages.yml                 Configuração do painel Pages CMS
index.html                 Página inicial (gerada)
loja/ produto/ trabalhos/ trabalho/ flashes/   Páginas internas (geradas)
en/ es/                    O site em inglês e em espanhol (gerados, mesmas páginas)
assets/
  css/style.css            Todo o visual (cores, tipografia, animações, celular)
  js/data.js               Carrega os arquivos de conteudo/ e arruma o que vem do painel
  js/main.js               Comportamento (menu, filtros, flash book, sacola, contato)
  js/commerce.js           Ponto de conexão com uma futura plataforma de loja
  fonts/                   Fontes próprias (SURREALES e PRINTED BOY SURREAL)
  img/                     Logo e faixas ornamentais (SVG)
  img/fotos/               Fotos enviadas pelo painel
tools/
  paginas/                 FONTE das páginas (layout + conteúdo de cada uma; traducoes.json = textos em inglês e espanhol)
  gerar-paginas.js         Monta os .html a partir de tools/paginas/
  gerar-ornamentos.js      Monta as faixas ornamentais
  faixa-*/ fontes/ logo/   Scripts que vetorizaram os desenhos do Marco
docs/                      Documentação (fontes e logo, faixas, documentos antigos)
material-do-marco/         Desenhos, fontes, logo e referências enviados pelo Marco (não são usados direto pelo site)
```

## Páginas

- **Inicial:** apresentação, 3 produtos, 9 trabalhos (grade 3 × 3; 8 no tablet e no celular), o flash book (dá para folhear ali; o botão "Ver de perto" abre em tela cheia com zoom) e o contato.
- **`loja/`:** todos os produtos, com filtros. `loja/?categoria=ceramica` já abre filtrada.
- **`produto/?id=...`:** fotos, preço, detalhes, sacola e "Você também pode gostar".
- **`trabalhos/`:** todos os trabalhos, com filtros.
- **`flashes/`:** o flash book completo.

O site existe em português (raiz), inglês (`en/`) e espanhol (`es/`); a troca fica no planeta do topo, à direita da sacola. O site sempre abre em português. Topo, rodapé e sacola são iguais em todas as páginas. **Não edite os `.html` gerados:** edite `tools/paginas/` e rode `node tools/gerar-paginas.js`.

## Como preencher (`conteudo/`, pelo painel)

- **`config`:** apresentação, bio, e-mail, WhatsApp e redes. Link vazio não aparece no site.
- **`produtos`:** `destaque: true` coloca na página inicial. `preco: null` mostra "Preço a definir" e esconde a compra. `demo: true` mostra o selo DEMO.
- **`trabalhos`:** `destaque: true` vai para a inicial. `produtoId` liga um trabalho a um produto da loja.
- **`flashes`:** `estado` pode ser `disponivel`, `reservado` ou `tatuado`. "Tenho interesse" preenche o contato.
- **Fotos:** enviadas pelo painel para `assets/img/fotos/`. Vazio mostra um placeholder hachurado.

## Contato

Formulário com 3 campos: nome, e-mail ou WhatsApp, mensagem. Envia direto para o e-mail pelo [FormSubmit](https://formsubmit.co) (gratuito).
- Na primeira mensagem, o FormSubmit manda um e-mail de ativação para o e-mail de **Textos e contatos**. É preciso clicar nele.
- Depois ele manda um código. Cole no campo **Código do FormSubmit** do painel para o e-mail não aparecer no código do site.
- Se o envio falhar, o site oferece abrir o e-mail.

## Pendências

- **Loja:** sem plataforma conectada; "Finalizar compra" avisa que é demonstração (`commerce.js`).
- Textos, fotos, nomes dos produtos e flashes ainda são provisórios.

## Ver no computador

Rode um servidor estático na pasta (ex.: `npx serve .`) e abra o endereço que ele mostrar. Abrir o `index.html` direto (file://) não carrega o conteúdo, porque o navegador bloqueia a leitura dos arquivos de `conteudo/`.

## Mais documentação

- [Como editar o site (painel)](docs/como-editar-o-site.md)
- [Fontes e logo](docs/fontes-e-logo.md)
- [Faixas ornamentais](docs/faixas-ornamentais.md)
- Documentos antigos (usados no começo do projeto; partes já foram substituídas, veja `AGENTS.md`): [manifesto](docs/manifesto_design_system.md), [blueprint](docs/blueprint_template_alien.md), [pesquisa](docs/pesquisa_fundamentos_e_conceito.md)
