/*
 * CONTEÚDO EDITÁVEL DO SITE — fonte única de dados
 * ------------------------------------------------------------
 * Edite aqui textos, contatos, produtos, trabalhos e flashes. Não é preciso mexer no HTML.
 *
 * imagem / imagens: caminho da foto (ex.: "assets/img/vaso-olho-do-sol.jpg").
 *                   Deixe "" (ou []) para mostrar o placeholder hachurado.
 * destaque: true  → aparece na página inicial.
 * demo: true      → dado de demonstração; mostra o selo "DEMO". Remova quando a informação for real.
 */
window.SITE_DATA = {
  /* ---------- Contato e redes ---------- */
  config: {
    nome: 'Marco Surreal',
    // Apresentação da abertura (texto provisório, resumido da bio do Marco; ele vai reescrever)
    apresentacao: 'Tatuador, designer e artista multidisciplinar. Com base na tatuagem tradicional e forte influência da psicodelia dos anos 60, do surrealismo e da op art, trabalha com cores vibrantes, distorções visuais e a mistura entre referências clássicas e contemporâneas.',
    // Parágrafos seguintes da bio na abertura (TEXTO DE PROTÓTIPO, só para testar a diagramação; trocar pela bio final)
    bio: [
      'No estúdio, cada projeto começa no desenho. Pode ser um flash pronto, uma peça criada a partir da ideia de quem chega, um estudo que vira cerâmica ou uma identidade visual. O mesmo traço passa da pele para o papel e para a peça.',
      'Neste site estão a loja, uma seleção de trabalhos, o flash book com os desenhos disponíveis e o contato para agendar uma sessão ou encomendar um projeto.'
    ],
    email: 'omarcosurreal@gmail.com',
    // Formulário de contato: as mensagens chegam neste e-mail pelo formsubmit.co.
    // Na primeira mensagem o FormSubmit manda um e-mail de ativação para esse endereço (é só confirmar).
    // Depois ele manda um código (ex.: 'a1b2c3...'); colocando o código aqui, o e-mail some do código do site.
    formulario: '',
    // WhatsApp só com números, com DDI e DDD. Ex.: '5511999998888'.
    // Se ficar vazio, o formulário envia por e-mail e o link de WhatsApp fica oculto.
    whatsapp: '5562982869136',
    instagram: 'https://www.instagram.com/marcosurreal/',
    behance: 'https://www.behance.net/marcomachado3',
    spotify: 'https://open.spotify.com/user/tonikow',
    pinterest: 'https://br.pinterest.com/marcosurreal/'
  },

  /* ---------- Produtos (loja) ----------
   * categoria: "camiseta" | "print" | "adesivo" | "ceramica" | "objeto"
   * preco: número em reais, ou null para "Preço a definir" (sem botão de compra)
   * estoque: quantidade máxima na sacola (peça única = 1)
   * disponibilidade: "disponivel" | "esgotado" | "sob-encomenda"
   * edicao: texto curto opcional (ex.: "Peça única", "Tiragem de 30")
   * detalhes: pares "Campo": "Valor" (materiais, dimensões, acabamento...) */
  produtos: [
    {
      id: 'p-vaso-olho-do-sol', nome: 'Vaso Totem "Olho do Sol"', categoria: 'ceramica',
      preco: 540, estoque: 1, disponibilidade: 'disponivel', edicao: 'Peça única',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER: descrição da peça]',
      detalhes: { 'Material': '[grés]', 'Acabamento': '[esmalte]', 'Dimensões': '[cm]' }
    },
    {
      id: 'p-serigrafia-01', nome: '[Serigrafia — título] (A2)', categoria: 'print',
      preco: 260, estoque: 30, disponibilidade: 'disponivel', edicao: '[Tiragem de 30]',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER]',
      detalhes: { 'Técnica': '[serigrafia]', 'Papel': '[—]', 'Formato': 'A2' }
    },
    {
      id: 'p-print-01', nome: '[Print — título] (A3)', categoria: 'print',
      preco: 190, estoque: 10, disponibilidade: 'disponivel', edicao: '',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER]',
      detalhes: { 'Papel': '[—]', 'Formato': 'A3' }
    },
    {
      id: 'p-camiseta-01', nome: '[Camiseta — estampa]', categoria: 'camiseta',
      preco: null, estoque: 10, disponibilidade: 'disponivel', edicao: '',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER]',
      detalhes: { 'Tamanhos': '[—]', 'Tecido': '[—]' }
    },
    {
      id: 'p-adesivo-01', nome: '[Adesivo — nome]', categoria: 'adesivo',
      preco: null, estoque: 50, disponibilidade: 'disponivel', edicao: '',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER]',
      detalhes: { 'Tamanho': '[cm]' }
    },
    {
      // Espaço reservado para completar a grade de 6 da vitrine; troque por um produto real
      id: 'p-produto-06', nome: '[Produto — nome]', categoria: 'camiseta',
      preco: null, estoque: 10, disponibilidade: 'disponivel', edicao: '',
      destaque: true, demo: true, imagens: [],
      descricao: '[A PREENCHER]',
      detalhes: {}
    }
  ],

  /* ---------- Trabalhos (portfólio) ----------
   * categoria: "tatuagem" | "design" | "ceramica"
   * produtoId: opcional. Liga o trabalho a um produto da loja (preço e estoque ficam só no produto). */
  trabalhos: [
    { id: 't01', titulo: '[Título do trabalho]', categoria: 'tatuagem', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: { 'Área': '[—]' } },
    { id: 't02', titulo: '[Título do trabalho]', categoria: 'tatuagem', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: {} },
    { id: 't03', titulo: '[Cartaz / Capa]', categoria: 'design', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: { 'Formato': '[—]', 'Cliente': '[—]' } },
    { id: 't04', titulo: '[Identidade visual]', categoria: 'design', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: {} },
    { id: 't05', titulo: 'Vaso Totem "Olho do Sol"', categoria: 'ceramica', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: {}, produtoId: 'p-vaso-olho-do-sol' },
    { id: 't06', titulo: '[Título do trabalho]', categoria: 'ceramica', ano: '', imagem: '', destaque: true,
      descricao: '[A PREENCHER]', ficha: {} }
  ],

  /* ---------- Flashes (desenhos para tatuagem) ----------
   * estado: "disponivel" | "reservado" | "tatuado"
   * tamanho, preco e exclusivo são opcionais. Não são vendidos pela sacola. */
  flashes: [
    { id: 'F01', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F02', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F03', nome: '[Nome do flash]', estado: 'reservado', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F04', nome: '[Nome do flash]', estado: 'tatuado', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F05', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F06', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F07', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F08', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F09', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F10', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F11', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true },
    { id: 'F12', nome: '[Nome do flash]', estado: 'disponivel', tamanho: '', preco: null, exclusivo: false, imagem: '', destaque: true, demo: true }
  ]
};
