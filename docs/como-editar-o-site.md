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
- **Mostrar na página inicial:** os 3 primeiros marcados vão para a inicial.
- **Exemplo (selo DEMO):** desmarque quando o produto for real.
- **Estado do flash:** Disponível, Reservado ou Tatuado.
- **Tamanho na folha (flash):** "Folha inteira" ocupa a página toda. "Pequena" divide a página: até 3 pequenas seguidas na lista ficam juntas na mesma folha.
- **Código (não mexa):** é o endereço da página do produto. Se mudar, links que você já mandou para alguém param de funcionar.

## Se algo der errado
Cada vez que você salva, o GitHub guarda uma cópia da versão anterior. Dá para voltar atrás no histórico do repositório (ou pedir para uma IA: "volte o arquivo conteudo/produtos.json para a versão anterior").

## O que o painel não muda
O visual (cores, faixas, fontes, layout) fica no código. Para isso, peça a uma IA e mande ela ler o `AGENTS.md`.
