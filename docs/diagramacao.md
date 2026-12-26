# "Mastering Graphics" (Jan V. White, 1983): princípios para o site

Os números de página seguem os marcadores `=== pN` do arquivo `livro.txt`.

## Princípios

1. **O espaço branco trabalha.** O espaço vazio deve ser usado de propósito, para levar o olho ao que importa, e não ficar como fundo passivo onde as coisas "sobraram" (p.23, p.25).
2. **Vazio tem que parecer intencional.** Uma diferença de espaço deve ser grande o bastante para mostrar que foi proposital. Espaços pequenos e soltos "não são grandes o bastante para ter drama, mas são grandes o bastante para parecer bagunça" (p.24, p.87).
3. **Repetir dá força.** Repetição, alinhamento de uma página para outra, pouca variedade de tipos e o mesmo lugar para elementos iguais deixam o conjunto forte e reconhecível, e não chato (p.20, p.82).
4. **O grid é um esqueleto.** O grid dá identidade e consistência, mas não substitui as decisões. Um grid flexível, com margens fixas e colunas que se dividem em 2, 3, 4 ou 5, aceita fotos de tamanhos variados (p.22, p.23).
5. **Módulos na proporção das fotos.** Se o grid tiver divisões horizontais, elas devem seguir a proporção das fotos (4:5, 2:3) (p.23).
6. **Cada assunto num retângulo claro.** Cada bloco ocupa um retângulo com bordas retas e alinhadas. O espaço entre os blocos funciona como um "fosso" que separa. Com alinhamento preciso, linhas divisórias ficam desnecessárias (p.26, p.27).
7. **Um elemento dominante.** Cada composição precisa de uma coisa que se destaca logo no primeiro olhar, em geral uma foto grande. Para o grande parecer grande, ponha coisas pequenas ao lado (p.25, p.119).
8. **Tamanho quer dizer importância.** O leitor entende que maior é mais importante. Dê à imagem o tamanho que ela merece, sem esticar para tapar um buraco. Ampliar uma foto fraca só mostra o defeito dela (p.109, p.112, p.114).
9. **Cortar até doer.** Recorte a foto até sobrar só o essencial. Assim ela pode aparecer maior e com mais força, ou ocupar menos espaço (p.114, p.115).
10. **Imagens vizinhas conversam.** Fotos lado a lado são como janelas na mesma parede. Os objetos devem ter escala parecida e o horizonte deve continuar de uma para a outra (p.115 a p.118).
11. **Agrupar imagens pequenas.** Imagens pequenas espalhadas somem. Juntas, num conjunto apertado ou num grid comum, elas agem como uma imagem grande no primeiro olhar (p.116, p.117, p.120).
12. **A legenda gruda na foto.** A legenda fica embaixo da foto, bem perto (no máximo cerca de 1 paicá, uns 4 mm) e alinhada com a borda da foto, sem recuo. Use pelo menos duas destas três coisas: alinhar com a borda lateral da foto, alinhar com o topo ou a base, deixar reto o lado que encosta na foto (p.86, p.87).
13. **A legenda informa.** O leitor olha as imagens antes do texto. A legenda deve trazer uma informação interessante, podendo começar com um mini-título em negrito que faça sentido sozinho (p.86, p.88).
14. **Títulos com contraste, mas em família.** Os títulos precisam ser bem maiores e mais fortes que o texto, sem passar da escala. Eles devem funcionar como um grupo no site inteiro, com uma família de fonte só, em caixa baixa normal e letras justas (p.82, p.83, p.85).
15. **Espaço do título padronizado.** O espaço em volta do título deve ser definido uma vez e repetido sempre. Não deixe esse espaço "absorver a sobra" do texto (p.167).
16. **Linha de leitura confortável.** Use 8 a 10 palavras por linha (cerca de 39 a 60 caracteres), com mais entrelinha quanto maior a linha. Alinhe o texto à esquerda com a direita irregular, sem justificar (p.77 a p.79, p.88).
17. **O leitor olha duas vezes.** No primeiro olhar rápido ele vê fotos e títulos e decide se fica. Só depois lê. Quem puxa o leitor são as imagens, junto com títulos que as explicam (p.116).
18. **Ritmo de sequência.** O conjunto é lido em progressão. Repetir o mesmo tipo de elemento no mesmo lugar liga as partes. A variedade deve nascer do conteúdo, não de enfeite inventado (p.20, p.25, p.104).
19. **Quebrar o padrão chama atenção.** Tudo o que interrompe um padrão atrai o olho. Por isso, a quebra (como uma imagem que vai até a borda) só funciona se o resto respeitar as margens e se for usada pouco (p.110, p.111, p.161).
20. **Listas e catálogos são padrão.** Numa lista ou num conjunto de retratos, o efeito está no grupo, não em cada item: espaçamento constante, borda esquerda precisa, números "pendurados" fora da margem e espaço entre os itens. Números sugerem ranking, então só numere se houver ordem (p.54, p.55, p.104 a p.106).

## Como aplicar no site

1. **Uma unidade de espaço.** Defina uma unidade (ex.: `--u: 8px`) e use só múltiplos dela para margens, `gap` e `padding`. O mesmo espaço entre todas as seções iguais. (Princípios 3, 15)
2. **Hierarquia de distâncias.** Legenda a 0,5–1u da foto. Fotos de um mesmo grid a 2–3u. Seções a 12–16u. O que pertence junto fica mais perto do que está separado. (Princípios 6, 12)
3. **Legenda embaixo, alinhada, sem recuo.** No card, `text-align: left`, a borda esquerda da legenda na mesma linha da borda esquerda da imagem, e `margin-top` pequeno. Nada de legenda centralizada sob foto alinhada à esquerda. (Princípio 12)
4. **Grid com a mesma proporção.** Na loja e nos trabalhos, todas as imagens do grid com o mesmo `aspect-ratio` (ex.: 4/5) e `object-fit: cover`. O corte deve focar no essencial (`object-position` quando preciso). (Princípios 5, 9, 10, 11)
5. **Bordas do grid alinhadas com o texto.** O grid de imagens e os títulos das seções começam na mesma margem esquerda, dentro do mesmo `max-width`. Sem blocos com larguras "quase iguais". (Princípios 4, 6)
6. **Sem vazio sobrando.** Se um bloco termina antes do vizinho (ex.: texto mais curto que a foto do "Sobre"), alinhe pelo topo e deixe o vazio embaixo, num só lugar. Não espalhe espaço extra entre parágrafos para "encher". (Princípios 1, 2)
7. **Foto grande + texto no "Sobre".** A foto é o elemento dominante (cerca de metade da largura ou mais). O texto fica ao lado, alinhado pelo topo da foto, com linhas de 8 a 10 palavras (`max-width: ~60ch`). Se o retrato olhar para um lado, ele deve olhar para o texto. (Princípios 7, 16, p.103)
8. **Escala de títulos fixa.** No máximo 3 tamanhos de título (seção, subtítulo, rótulo), definidos como variáveis e repetidos em todas as páginas. O título da seção deve ser bem maior que o texto (pelo menos 2×), e o título do hero pode ser bem maior porque tem poucas palavras. (Princípios 14, 15)
9. **O hero puxa o primeiro olhar.** Sobre o vídeo, só o título e no máximo uma linha de apoio. O vídeo é o dominante e o título explica. Nada de texto corrido no hero. (Princípios 7, 17)
10. **Ritmo entre seções.** Alterne seções de imagem (grids) e seções de texto (sobre, contato), sempre com a mesma estrutura: título no mesmo lugar, mesmo espaço abaixo do título, mesma margem. Só uma seção pode quebrar o padrão (ex.: imagem de borda a borda). (Princípios 18, 19)
11. **Lista de fatos.** Itens com o mesmo espaço vertical entre si (1–2u), rótulo e valor alinhados em duas colunas fixas (`grid-template-columns: auto 1fr`) e borda esquerda reta. Use marcadores neutros, não números, a não ser que a ordem importe. (Princípio 20)
12. **Formulário dentro do grid.** Os campos ficam com a mesma largura e a mesma borda esquerda do título da seção, com espaço igual entre eles. O rótulo fica mais perto do seu campo do que do campo anterior. Linhas e caixas só onde ajudam a separar. (Princípios 6, 12, p.156, p.157)
