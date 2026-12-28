# Como editar o site sozinho (painel Pages CMS)

O painel muda textos, contatos, produtos, trabalhos e flashes, e envia fotos. Não precisa saber programar.

## Entrar
1. Abra **https://app.pagescms.org** (funciona no computador e no celular).
2. Entre com a sua conta do GitHub.
3. Escolha o repositório **Marco-Surreal/Portf-lio** e a branch **main**.
4. No menu da esquerda aparecem:
   - **Textos e contatos:** apresentação, bio, e-mail, WhatsApp, redes
   - **Loja (produtos)**
   - **Trabalhos**
   - **Flashes**
   - **Media:** as fotos enviadas

## Mudar um texto
1. Clique na seção (ex.: **Textos e contatos**).
2. Mude o texto.
3. Clique em **Save** (Salvar). Em 1 a 2 minutos o site atualiza. Se não aparecer, recarregue a página do site.

## Destacar palavras
No **Sobre** (e em qualquer texto de **Textos e contatos**), a palavra entre dois asteriscos de cada lado fica destacada com o amarelo da logo. Exemplo: `sou **tatuador** e **ceramista**`. Faça o mesmo nos campos em inglês e em espanhol.

## Pôr uma foto
1. Abra o item (ex.: um produto em **Loja**).
2. No campo **Fotos** (ou **Foto** / **Desenho**), clique para enviar a imagem do computador ou do celular.
3. Clique em **Save**.

Dica: use JPG ou WebP com até uns 1600 px de largura. Fotos muito grandes deixam o site lento.

## Acrescentar um produto, trabalho ou flash
1. Abra a seção e clique em **Add an entry** (Adicionar), no fim da lista.
2. Preencha. Deixe **Código** vazio: o site cria sozinho.
3. Para mudar a ordem, arraste os itens na lista.
4. **Save**.

## Campos que valem saber
- **Preço vazio:** aparece "Preço a definir" e o botão de compra some.
- **Mostrar na página inicial:** vão para a inicial os 3 primeiros produtos e os 9 primeiros trabalhos marcados (os trabalhos numa grade 3 × 3; no celular, os 8 primeiros, 4 por tela).
- **Exemplo (selo DEMO):** desmarque quando o produto for real.
- **Estado do flash:** Disponível, Reservado ou Tatuado.
- **Tamanho na folha (flash):** "Folha inteira" ocupa a página toda. "Pequena" divide a página: até 3 pequenas seguidas na lista ficam juntas na mesma folha.
- **Código (não mexa):** é o endereço da página do produto. Se mudar, links que você já mandou para alguém param de funcionar.

## Página de um trabalho (como no Behance)
Um trabalho com **Página do projeto** preenchida ganha uma página própria, e o card dele leva até ela.
1. Abra **Trabalhos** e o trabalho.
2. Em **Página do projeto**, cada bloco é uma linha da página, na ordem da lista:
   - **Fotos lado a lado:** 1 foto ocupa a linha inteira; 2 ou mais ficam lado a lado, com a mesma altura. No celular, um bloco com mais de 4 fotos quebra em linhas de até 4, todas com a mesma altura.
   - **Vídeo (link):** link do YouTube, do Vimeo ou do vídeo do Behance. Escolha o **Formato do vídeo** (deitado, em pé ou quadrado).
   - **Texto:** aparece embaixo das fotos ou do vídeo. Um bloco só com texto vira um parágrafo solto.
3. **Link do Behance:** mostra o botão "Ver no Behance" no fim da página.
4. A **Foto** do trabalho é a capa do card (aparece quadrada). O **Tipo** na Ficha (ex.: Identidade visual) aparece no card no lugar da categoria.

## Inglês e espanhol
O site tem três versões: português (o endereço de sempre), inglês (`/en/`) e espanhol (`/es/`). Quem visita troca no **planeta** do topo, à direita da sacola. O site sempre abre em português.
- No painel, cada texto tem logo abaixo um campo **em inglês** e outro **em espanhol**.
- Campo vazio mostra o texto em português.
- Mudou o texto em português? Mude também os outros dois, ou apague, para aparecer o português.
- Menus, botões e avisos do site já estão traduzidos. Eles ficam no código, não no painel.
- Nos projetos de design, o inglês é o seu texto do Behance e o espanhol foi traduzido do português. Confira quando puder.

## Se algo der errado
Cada vez que você salva, o GitHub guarda uma cópia da versão anterior. Dá para voltar atrás no histórico do repositório (ou pedir para uma IA: "volte o arquivo conteudo/produtos.json para a versão anterior").

## O que o painel não muda
O visual (cores, faixas, fontes, layout) fica no código. Para isso, peça a uma IA e mande ela ler o `AGENTS.md`.
