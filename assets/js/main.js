/* O conteúdo vem de conteudo/*.json, carregado por data.js (window.SITE_DADOS). */
(window.SITE_DADOS || Promise.resolve(null)).then(function (DATA) {
  'use strict';

  DATA = DATA || { config: {}, produtos: [], trabalhos: [], flashes: [] };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CART_KEY = 'marcosurreal:sacola';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* O site tem várias páginas: a inicial (vitrine) e loja/, trabalhos/, flashes/ e produto/.
     Todas usam este arquivo; cada parte abaixo só roda se a página tiver o bloco dela.
     <body data-pagina="..." data-raiz="../"> diz qual é a página e o caminho até a raiz do site. */
  var PAGINA = document.body.getAttribute('data-pagina') || 'inicio';
  var RAIZ = document.body.getAttribute('data-raiz') || '';
  /* Língua da página (data-lingua no body: pt, en ou es). Os links entre páginas usam INICIO (a inicial da mesma língua);
     os arquivos usam RAIZ. Os textos fixos do site em inglês e espanhol ficam em TEXTOS: a chave é o texto em português.
     Texto novo aqui no main.js: escreva t('texto em português') e acrescente as traduções em TEXTOS. */
  var LINGUA = document.body.getAttribute('data-lingua') || 'pt';
  var INICIO = document.body.getAttribute('data-inicio');
  if (INICIO == null) INICIO = RAIZ;
  var TEXTOS = {
    en: {
      'Camiseta': 'T-shirt', 'Adesivo': 'Sticker', 'Cerâmica': 'Ceramics', 'Objeto': 'Object',
      'Camisetas': 'T-shirts', 'Adesivos': 'Stickers', 'Cerâmicas': 'Ceramics', 'Objetos': 'Objects',
      'Disponível': 'Available', 'Esgotado': 'Sold out', 'Sob encomenda': 'Made to order',
      'Preço a definir': 'Price to be set', 'ÚNICA': 'UNIQUE',
      'Ver detalhes': 'See details', 'Adicionar à sacola': 'Add to bag', '+ Sacola': '+ Bag', 'Todos': 'All',
      'Produto não encontrado': 'Product not found',
      'Esse produto não está mais na loja ou o link está incompleto.': 'This product is no longer in the shop, or the link is incomplete.',
      'Ver a loja': 'See the shop', 'Loja': 'Shop', 'Categoria': 'Category', 'Edição': 'Edition', 'Disponibilidade': 'Availability',
      'Voltar para a loja': 'Back to the shop', 'Ver {cat}': 'See {cat}', 'Foto': 'Photo',
      'Preço a definir. Fale comigo para saber mais.': 'Price to be set. Get in touch to know more.',
      'Tirar dúvidas': 'Ask a question', 'Você também pode gostar': 'You may also like',
      'Tatuagem': 'Tattoo', 'VER PROJETO': 'VIEW PROJECT', 'VER DETALHES': 'VIEW DETAILS', 'Ver o projeto': 'View the project',
      'Disponível na loja': 'Available in the shop', 'Ver na loja': 'See in the shop', 'Ano': 'Year', 'Tipo': 'Type',
      'Trabalho não encontrado': 'Project not found',
      'Esse trabalho não está mais no site ou o link está incompleto.': 'This project is no longer on the site, or the link is incomplete.',
      'Ver os trabalhos': 'See all work', 'Trabalhos': 'Work', 'Voltar para os trabalhos': 'Back to all work',
      'Ver no Behance': 'View on Behance', 'Outros trabalhos': 'More work',
      'carrossel': 'carousel', 'Foto anterior': 'Previous photo', 'Próxima foto': 'Next photo',
      'VER FOTOS': 'VIEW PHOTOS', 'Ver as fotos': 'See the photos', 'Fechar': 'Close',
      'Tatuagem anterior': 'Previous tattoo', 'Próxima tatuagem': 'Next tattoo', 'Ver o processo': 'See the process',
      'Abrir ✦': 'Open ✦', 'Flash book: use as setas para folhear': 'Flash book: use the arrow keys to flip through',
      'Voltar 3 folhas': 'Back 3 pages', 'Página anterior': 'Previous page', 'Próxima página': 'Next page', 'Avançar 3 folhas': 'Forward 3 pages',
      'Capa': 'Cover', 'Contracapa': 'Back cover', '{a} de {b}': '{a} of {b}',
      'Aproximar': 'Zoom in', 'Afastar': 'Zoom out',
      'Dois toques ou pinça para aproximar': 'Double tap or pinch to zoom in', 'Role o mouse em cima do livro para aproximar': 'Scroll over the book to zoom in', 'Arraste para ver; dois toques para afastar': 'Drag to look around; double tap to zoom out',
      'Envio ainda não configurado.': 'Sending is not set up yet.',
      'Tenho interesse no flash {id} ({nome}).': "I'm interested in flash {id} ({nome}).",
      'Informe seu nome.': 'Please enter your name.', 'Informe seu e-mail ou WhatsApp.': 'Please enter your email or WhatsApp.',
      'Confira o e-mail.': 'Please check the email.', 'Confira o número (com DDD).': 'Please check the number (with area code).',
      'Escreva sua mensagem.': 'Please write your message.',
      'Não foi possível enviar agora. Tente de novo ou escreva direto para': "Couldn't send it right now. Try again or write directly to",
      'Revise os campos destacados.': 'Please check the highlighted fields.',
      'Enviando…': 'Sending…', 'Mensagem enviada! Logo eu respondo.': "Message sent! I'll reply soon.", 'Enviar mensagem': 'Send message',
      'A sacola está vazia.': 'Your bag is empty.', 'peça única': 'one of a kind',
      'Diminuir quantidade de {nome}': 'Decrease quantity of {nome}', 'Aumentar quantidade de {nome}': 'Increase quantity of {nome}',
      'Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.': "Demo: the shop isn't connected to a payment platform yet. No order was placed.",
      'A partir de {preco}': 'From {preco}', 'Ver opções': 'See options', 'Formato': 'Format', 'Moldura': 'Frame', 'moldura {cor}': '{cor} frame', 'Tamanho': 'Size', 'Comprar agora': 'Buy now',
      'Feito e enviado pela YouDraw. O pagamento (Pix ou cartão) e o frete ficam no checkout seguro da YouDraw.': 'Made and shipped by YouDraw. Payment (Pix or card) and shipping are handled in the secure YouDraw checkout (Brazil only).',
      'Escolha um tamanho.': 'Choose a size.', '+ frete': '+ shipping', 'Indo para o pagamento…': 'Going to payment…',
      'Cerâmicas e peças originais são vendidas direto comigo.': 'Ceramics and original pieces are sold directly by me.',
      'Oi, Marco! Quero comprar: {itens}.': "Hi Marco! I'd like to buy: {itens}.", 'Chamar no WhatsApp': 'Message me on WhatsApp',
      'Por enquanto o pagamento aceita um item por vez (1 unidade). Deixe só um na sacola e finalize.': 'For now, checkout takes one item at a time (1 unit). Leave just one in the bag and check out.',
      'Não foi possível abrir o pagamento agora. Tente de novo em instantes.': "Couldn't open the payment page right now. Please try again in a moment.",
      'Só a impressão': 'Print only', 'Moldura clássica': 'Classic frame', 'Moldura fina': 'Slim frame',
      'Impresso em papel premium, em alta resolução. Vai enrolado num tubo de papelão duro, para chegar inteiro.': 'Printed on premium paper in high resolution. Shipped rolled in a hard cardboard tube, so it arrives intact.',
      'Moldura tradicional, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.': 'Classic frame, acrylic front and a hook to hang. Arrives ready for the wall. Acrylic is light, clear as glass and does not break in shipping.',
      'Moldura fina e discreta, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.': 'Slim, discreet frame, acrylic front and a hook to hang. Arrives ready for the wall. Acrylic is light, clear as glass and does not break in shipping.',
      'Oi, Marco! Tenho uma dúvida sobre o print {nome}.': 'Hi Marco! I have a question about the print {nome}.',
      'Você está em': 'You are here', 'Print de Marco Surreal': 'Print by Marco Surreal', 'Comprar': 'Buy',
      'Ecobag': 'Tote bag', 'Ecobags': 'Tote bags', 'Ecobag de Marco Surreal': 'Tote bag by Marco Surreal', 'Sacola de algodão': 'Cotton tote',
      'Ecobag de algodão cru (bege), com a estampa na frente.': 'Raw cotton tote bag (beige), printed on the front.',
      'Oi, Marco! Tenho uma dúvida sobre a ecobag {nome}.': 'Hi Marco! I have a question about the {nome} tote bag.',
      'Pagamento seguro com Pix ou cartão': 'Secure payment with Pix or card',
      'Feito sob encomenda, produzido em 2 a 5 dias úteis. Frete calculado no pagamento, com o seu CEP.': 'Made to order, produced in 2 to 5 business days. Shipping is calculated at payment (Brazil only).',
      'Dúvidas? Fale comigo no WhatsApp': 'Questions? Message me on WhatsApp',
      'No pagamento, ajuste a quantidade para {n} no botão +.': 'At checkout, set the quantity to {n} with the + button.',
      'Seu e-mail': 'Your email', 'voce@email.com': 'you@email.com',
      'Coloque seu e-mail para pagar tudo junto, com um frete só.': 'Enter your email to pay for everything together, with a single shipping fee.',
      'Remover': 'Remove', 'Pagar este item': 'Pay for this item', 'Frete calculado no pagamento, com o seu CEP.': 'Shipping is calculated at payment.',
      'Por enquanto cada item é pago separado, com o frete de cada um. Use "Pagar este item" em cada linha.': 'For now each item is paid separately, each with its own shipping. Use "Pay for this item" on each line.'
    },
    es: {
      'Adesivo': 'Sticker', 'Cerâmica': 'Cerámica', 'Adesivos': 'Stickers', 'Cerâmicas': 'Cerámicas',
      'Disponível': 'Disponible', 'Esgotado': 'Agotado', 'Sob encomenda': 'Por encargo',
      'Preço a definir': 'Precio a definir',
      'Ver detalhes': 'Ver detalles', 'Adicionar à sacola': 'Añadir a la bolsa', '+ Sacola': '+ Bolsa',
      'Produto não encontrado': 'Producto no encontrado',
      'Esse produto não está mais na loja ou o link está incompleto.': 'Este producto ya no está en la tienda o el enlace está incompleto.',
      'Ver a loja': 'Ver la tienda', 'Loja': 'Tienda', 'Categoria': 'Categoría', 'Edição': 'Edición', 'Disponibilidade': 'Disponibilidad',
      'Voltar para a loja': 'Volver a la tienda',
      'Preço a definir. Fale comigo para saber mais.': 'Precio a definir. Escríbeme para saber más.',
      'Tirar dúvidas': 'Hacer una consulta', 'Você também pode gostar': 'También te puede gustar',
      'Tatuagem': 'Tatuaje', 'Design': 'Diseño', 'VER PROJETO': 'VER PROYECTO', 'VER DETALHES': 'VER DETALLES', 'Ver o projeto': 'Ver el proyecto',
      'Disponível na loja': 'Disponible en la tienda', 'Ver na loja': 'Ver en la tienda', 'Ano': 'Año',
      'Trabalho não encontrado': 'Proyecto no encontrado',
      'Esse trabalho não está mais no site ou o link está incompleto.': 'Este proyecto ya no está en el sitio o el enlace está incompleto.',
      'Ver os trabalhos': 'Ver los trabajos', 'Trabalhos': 'Trabajos', 'Voltar para os trabalhos': 'Volver a los trabajos',
      'Ver no Behance': 'Ver en Behance', 'Outros trabalhos': 'Otros trabajos',
      'carrossel': 'carrusel', 'Próxima foto': 'Foto siguiente',
      'Ver as fotos': 'Ver las fotos', 'Fechar': 'Cerrar',
      'Tatuagem anterior': 'Tatuaje anterior', 'Próxima tatuagem': 'Tatuaje siguiente', 'Ver o processo': 'Ver el proceso',
      'Flash book: use as setas para folhear': 'Flash book: usa las flechas del teclado para hojear',
      'Voltar 3 folhas': 'Retroceder 3 hojas', 'Próxima página': 'Página siguiente', 'Avançar 3 folhas': 'Avanzar 3 hojas',
      'Capa': 'Portada', 'Contracapa': 'Contraportada',
      'Aproximar': 'Acercar', 'Afastar': 'Alejar',
      'Dois toques ou pinça para aproximar': 'Toca dos veces o pellizca para acercar', 'Role o mouse em cima do livro para aproximar': 'Gira la rueda del ratón sobre el libro para acercar', 'Arraste para ver; dois toques para afastar': 'Arrastra para mirar; toca dos veces para alejar',
      'Envio ainda não configurado.': 'El envío todavía no está configurado.',
      'Tenho interesse no flash {id} ({nome}).': 'Me interesa el flash {id} ({nome}).',
      'Informe seu nome.': 'Escribe tu nombre.', 'Informe seu e-mail ou WhatsApp.': 'Escribe tu correo o WhatsApp.',
      'Confira o e-mail.': 'Revisa el correo.', 'Confira o número (com DDD).': 'Revisa el número (con código de área).',
      'Escreva sua mensagem.': 'Escribe tu mensaje.',
      'Não foi possível enviar agora. Tente de novo ou escreva direto para': 'No se pudo enviar ahora. Intenta de nuevo o escribe directamente a',
      'Revise os campos destacados.': 'Revisa los campos marcados.',
      'Mensagem enviada! Logo eu respondo.': '¡Mensaje enviado! Te respondo pronto.', 'Enviar mensagem': 'Enviar mensaje',
      'A sacola está vazia.': 'La bolsa está vacía.', 'peça única': 'pieza única',
      'Diminuir quantidade de {nome}': 'Disminuir la cantidad de {nome}', 'Aumentar quantidade de {nome}': 'Aumentar la cantidad de {nome}',
      'Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.': 'Demostración: la tienda todavía no está conectada a una plataforma de pago. No se hizo ningún pedido.',
      'A partir de {preco}': 'Desde {preco}', 'Ver opções': 'Ver opciones', 'Formato': 'Formato', 'Moldura': 'Marco', 'moldura {cor}': 'marco {cor}', 'Tamanho': 'Tamaño', 'Comprar agora': 'Comprar ahora',
      'Feito e enviado pela YouDraw. O pagamento (Pix ou cartão) e o frete ficam no checkout seguro da YouDraw.': 'Hecho y enviado por YouDraw. El pago (Pix o tarjeta) y el envío se hacen en el checkout seguro de YouDraw (solo Brasil).',
      'Escolha um tamanho.': 'Elige un tamaño.', '+ frete': '+ envío', 'Indo para o pagamento…': 'Yendo al pago…',
      'Cerâmicas e peças originais são vendidas direto comigo.': 'Las cerámicas y piezas originales las vendo directamente.',
      'Oi, Marco! Quero comprar: {itens}.': '¡Hola, Marco! Quiero comprar: {itens}.', 'Chamar no WhatsApp': 'Escríbeme por WhatsApp',
      'Por enquanto o pagamento aceita um item por vez (1 unidade). Deixe só um na sacola e finalize.': 'Por ahora el pago acepta un artículo a la vez (1 unidad). Deja solo uno en la bolsa y finaliza.',
      'Não foi possível abrir o pagamento agora. Tente de novo em instantes.': 'No se pudo abrir el pago ahora. Intenta de nuevo en un momento.',
      'Só a impressão': 'Solo la impresión', 'Moldura clássica': 'Marco clásico', 'Moldura fina': 'Marco fino',
      'Impresso em papel premium, em alta resolução. Vai enrolado num tubo de papelão duro, para chegar inteiro.': 'Impreso en papel premium, en alta resolución. Se envía enrollado en un tubo de cartón duro, para que llegue intacto.',
      'Moldura tradicional, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.': 'Marco tradicional, acrílico al frente y gancho para colgar. Llega listo para la pared. El acrílico es liviano, transparente como el vidrio y no se rompe en el envío.',
      'Moldura fina e discreta, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.': 'Marco fino y discreto, acrílico al frente y gancho para colgar. Llega listo para la pared. El acrílico es liviano, transparente como el vidrio y no se rompe en el envío.',
      'Oi, Marco! Tenho uma dúvida sobre o print {nome}.': '¡Hola, Marco! Tengo una duda sobre el print {nome}.',
      'Você está em': 'Estás en', 'Print de Marco Surreal': 'Print de Marco Surreal', 'Comprar': 'Comprar',
      'Ecobag': 'Bolsa de tela', 'Ecobags': 'Bolsas de tela', 'Ecobag de Marco Surreal': 'Bolsa de tela de Marco Surreal', 'Sacola de algodão': 'Bolsa de algodón',
      'Ecobag de algodão cru (bege), com a estampa na frente.': 'Bolsa de algodón crudo (beige), con la estampa al frente.',
      'Oi, Marco! Tenho uma dúvida sobre a ecobag {nome}.': '¡Hola, Marco! Tengo una duda sobre la bolsa {nome}.',
      'Pagamento seguro com Pix ou cartão': 'Pago seguro con Pix o tarjeta',
      'Feito sob encomenda, produzido em 2 a 5 dias úteis. Frete calculado no pagamento, com o seu CEP.': 'Hecho por encargo, producido en 2 a 5 días hábiles. El envío se calcula en el pago (solo Brasil).',
      'Dúvidas? Fale comigo no WhatsApp': '¿Dudas? Escríbeme por WhatsApp',
      'No pagamento, ajuste a quantidade para {n} no botão +.': 'En el pago, ajusta la cantidad a {n} con el botón +.',
      'Seu e-mail': 'Tu correo', 'voce@email.com': 'tu@correo.com',
      'Coloque seu e-mail para pagar tudo junto, com um frete só.': 'Escribe tu correo para pagar todo junto, con un solo envío.',
      'Remover': 'Quitar', 'Pagar este artículo': 'Pagar este artículo', 'Pagar este item': 'Pagar este artículo', 'Frete calculado no pagamento, com o seu CEP.': 'El envío se calcula en el pago.',
      'Por enquanto cada item é pago separado, com o frete de cada um. Use "Pagar este item" em cada linha.': 'Por ahora cada artículo se paga por separado, con su propio envío. Usa "Pagar este artículo" en cada línea.'
    }
  };
  /** Texto fixo na língua da página; {nome} etc. são trocados pelos valores de v. */
  function t(s, v) {
    var r = (TEXTOS[LINGUA] || {})[s] || s;
    return v ? r.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }) : r;
  }
  /** Caminho de um arquivo do site (ex.: fotos de conteudo/*.json) a partir da página atual. */
  function caminho(src) { return !src || /^(https?:|data:|\/)/.test(src) ? src : RAIZ + src; }
  function linkProduto(id) { return INICIO + 'produto/?id=' + encodeURIComponent(id); }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  /** Foto real se existir, senão placeholder hachurado. */
  function media(src, label) {
    return src
      ? '<img src="' + esc(caminho(src)) + '" alt="' + esc(label) + '" loading="lazy" />'
      : '<div class="ph" data-label="' + esc(label) + '"></div>';
  }

  /* ---------- Bloqueio de scroll compartilhado ---------- */
  var locks = 0;
  function lock(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    document.body.classList.toggle('is-locked', locks > 0);
  }

  /* ---------- Barra do topo: marca o destino da seção visível ---------- */
  // Links para outras páginas: o da página atual fica marcado (data-pagina no link).
  $$('.nav-links a[data-pagina]').forEach(function (a) {
    if (a.getAttribute('data-pagina') === PAGINA) a.setAttribute('aria-current', 'page');
  });
  // Línguas (o planeta do topo): leva para a mesma página na outra língua, com o mesmo ?id= e a mesma #seção
  var langLinks = $$('.nav-lang a').map(function (a) { return { a: a, base: a.getAttribute('href') }; });
  function linguaLinks() { langLinks.forEach(function (l) { l.a.setAttribute('href', l.base + window.location.search + window.location.hash); }); }
  linguaLinks();
  window.addEventListener('hashchange', linguaLinks);
  // a lista de línguas fecha ao clicar fora dela ou com Esc
  var langMenu = $('.nav-lang');
  if (langMenu) {
    document.addEventListener('click', function (e) { if (langMenu.open && !langMenu.contains(e.target)) langMenu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && langMenu.open) { langMenu.open = false; $('summary', langMenu).focus(); } });
  }
  // Links de âncora (#topo, #contato) na própria página: marca o da seção visível.
  var navLinks = $$('.nav-links a[href^="#"]').filter(function (a) { return $(a.getAttribute('href')); });
  var navTargets = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  function updateCurrent() {
    var line = window.innerHeight * 0.35, current = null;
    navTargets.forEach(function (sec, i) {
      var r = sec.getBoundingClientRect();
      if (r.top <= line && r.bottom > line && !current) current = navLinks[i];
    });
    navLinks.forEach(function (a) {
      if (a === current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }

  var heroBig = $('#hero-logo');

  /* Imagens do topo: posição da Cerâmica em relação à imagem principal e à bio.
     Mede sem transformações (offsetLeft/offsetTop). No celular as imagens ficam embaixo do texto. */
  var heroHold = $('#hero-image');
  var sideBySide = window.matchMedia('(min-width: 641px)');
  function absLeft(el) { var x = 0; while (el) { x += el.offsetLeft; el = el.offsetParent; } return x; }
  function absTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
  function placeHeroImages() {
    if (!heroHold) return;
    var b = $('.hero-layer--b', heroHold);
    b.style.left = ''; b.style.top = ''; b.style.bottom = '';
    if (!sideBySide.matches) return;
    // A Cerâmica acompanha a principal: fica até 50% da largura para a esquerda dela,
    // mas nunca por cima da bio (aí ela chega mais perto da principal).
    var W = heroHold.offsetWidth, holdLeft = absLeft(heroHold), holdTop = absTop(heroHold);
    var bLeft = -0.5 * W;
    var intro = $('.hero-intro');
    if (intro) bLeft = Math.max(bLeft, absLeft(intro) + intro.offsetWidth + 16 - holdLeft);
    b.style.left = Math.round(bLeft) + 'px';
    // Na altura: passa um pouco para baixo da principal, na mesma medida em que o
    // Ateliê / Retrato passa para cima (6% da altura do bloco). Sem sair da seção embaixo.
    var bTop = heroHold.offsetHeight * 1.06 - b.offsetHeight;
    var bMax = $('.hero').offsetHeight - 24 - b.offsetHeight - holdTop;
    bTop = Math.round(Math.min(bTop, bMax));
    b.style.top = bTop + 'px'; b.style.bottom = 'auto';
  }
  function layoutHero() { placeHeroImages(); }
  layoutHero();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutHero);
  window.addEventListener('resize', layoutHero);

  /* ---------- Hero reveal ---------- */
  window.requestAnimationFrame(function () {
    setTimeout(function () { document.body.classList.add('is-loaded'); }, 80);
  });

  /* ---------- Logo: os ecos sobem do túnel de novo quando o mouse passa ----------
     A entrada inicial é só CSS (.is-loaded). Aqui o eco é reiniciado tirando e recolocando a classe. */
  if (heroBig && !reduceMotion) {
    var echoes = $$('.hero-logo__echo', heroBig);
    var lastEcho = echoes[echoes.length - 1];
    var echoBusy = true; // a entrada já toca os ecos
    if (lastEcho) lastEcho.addEventListener('animationend', function () { echoBusy = false; });
    heroBig.addEventListener('mouseenter', function () {
      if (echoBusy || !lastEcho) return;
      echoBusy = true;
      heroBig.classList.remove('is-echo');
      void heroBig.offsetWidth; // força o navegador a reiniciar a animação
      heroBig.classList.add('is-echo');
    });
  }

  /* ---------- Movimento ligado ao scroll e ao mouse (coreografia do Alien) ----------
   * Valores tirados das interações do template (webflow.js):
   *  - "Hero Animation": com o progresso da seção, a linha vertical cresce 0→100% e o bloco
   *    de imagens anda até (-110px, 150px). Suavização 81 → lerp 0.19.
   *  - "Project Look At Mouse": o card gira até ±15° nos eixos X e Y. Suavização 93 → lerp 0.07.
   * O deslocamento do bloco de imagens só roda no desktop (≥ 992px), como no original.
   * Além disso, cada imagem com data-depth acompanha o mouse em profundidade própria,
   * para as camadas deslizarem umas sobre as outras. */
  var hero = $('.hero');
  var blockFill = $('.block-line__fill');
  var heroHolder = $('#hero-image');
  var heroLayers = $$('.hero-layer');
  var desktop = window.matchMedia('(min-width: 992px)');

  var mouse = { tx: 0, ty: 0, x: 0, y: 0 };
  var heroP = hero ? progressOf(hero) : 0;
  var cards = [];   // estados dos cards em movimento
  var drifts = [];  // fotos das seções que acompanham o mouse (preenchido depois de montar as grades)
  var running = false;

  function clamp01(v) { return Math.min(1, Math.max(0, v)); }
  /** 0 quando a seção começa a entrar por baixo, 1 quando termina de sair por cima. */
  function progressOf(el) {
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    return clamp01((vh - r.top) / (vh + r.height));
  }
  function near(a, b, eps) { return Math.abs(a - b) < eps; }

  /* A barra do topo fica escura quando passa sobre uma seção escura */
  var DARK = '.theme-dark, .shop, .footer:not(.footer--claro), .ornament-band--dark, .ornament-band--forest';
  var navH = $('.navbar').offsetHeight;
  function updateNav() {
    var el = document.elementFromPoint(window.innerWidth / 2, navH + 2);
    document.body.classList.toggle('nav-dark', !!(el && el.closest(DARK)));
    // rodada 59: em cima da capa (vídeo) a barra fica transparente, com as letras claras
    document.body.classList.toggle('nav-capa', !!(el && el.closest('.capa')));
    document.body.classList.add('nav-medida');
  }

  function render() {
    var settled = true;
    updateNav();
    updateCurrent();
    var hp = hero ? progressOf(hero) : 0;
    heroP += (hp - heroP) * 0.19;
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    if (!near(hp, heroP, 0.0005) || !near(mouse.tx, mouse.x, 0.0005) || !near(mouse.ty, mouse.y, 0.0005)) settled = false;

    if (blockFill) blockFill.style.height = (heroP * 100).toFixed(2) + '%';

    if (!reduceMotion) {
      var big = desktop.matches;
      // Desconta o ponto de partida (p0 = topo da página) para as imagens não começarem
      // empurradas para baixo e cortadas; elas descem a partir dali conforme a rolagem.
      var p0 = hero ? window.innerHeight / (window.innerHeight + hero.offsetHeight) : 0;
      if (heroHolder) heroHolder.style.transform = big ? 'translate3d(' + (-110 * (heroP - p0)).toFixed(2) + 'px,' + (150 * (heroP - p0)).toFixed(2) + 'px,0)' : '';
      heroLayers.forEach(function (el) {
        var d = parseFloat(el.getAttribute('data-depth')) || 1;
        el.style.transform = 'translate3d(' + (mouse.x * 11 * d).toFixed(2) + 'px,' + (mouse.y * 8 * d).toFixed(2) + 'px,0)';
      });
      drifts.forEach(function (el) {
        var d = parseFloat(el.getAttribute('data-depth')) || 1;
        el.style.transform = 'translate3d(' + (mouse.x * 11 * d).toFixed(2) + 'px,' + (mouse.y * 8 * d).toFixed(2) + 'px,0)';
      });
      cards.forEach(function (c) {
        c.rx += (c.tgx - c.rx) * 0.07;
        c.ry += (c.tgy - c.ry) * 0.07;
        c.lift += (c.tlift - c.lift) * 0.22;   // o Alien sobe o card com transition de 0.3s
        c.el.style.transform = 'translateY(' + c.lift.toFixed(2) + 'px) rotateX(' + c.rx.toFixed(2) + 'deg) rotateY(' + c.ry.toFixed(2) + 'deg)';
        if (!near(c.tgx, c.rx, 0.01) || !near(c.tgy, c.ry, 0.01) || !near(c.tlift, c.lift, 0.05)) settled = false;
      });
    }

    if (settled) running = false; else window.requestAnimationFrame(render);
  }
  function wake() { if (!running) { running = true; window.requestAnimationFrame(render); } }
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  if (!reduceMotion) {
    window.addEventListener('mousemove', function (e) {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
      wake();
    }, { passive: true });
  }
  wake();

  /* ---------- Inclinação 3D + brilho de vidro ---------- */
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function bindTilt(el) {
    if (reduceMotion || !canHover || el._tilt) return;
    el._tilt = true;
    var zone = el.closest('.card, .product') || el;   // nos cards o botão de clique cobre a imagem
    zone.addEventListener('pointerenter', function () { el.classList.add('is-hover'); el.style.setProperty('--s', '1.035'); });
    zone.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      var py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      el.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - py) * 11).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    });
    zone.addEventListener('pointerleave', function () {
      el.classList.remove('is-hover');
      ['--rx', '--ry', '--s'].forEach(function (p) { el.style.removeProperty(p); });
    });
  }

  /** Cards do portfólio: giro de ±15° seguindo o mouse + subida de 10px + brilho de vidro na imagem. */
  function bindCard(card) {
    if (reduceMotion || !canHover) return;
    var item = $('.card-item', card), glass = $('.glass', card);
    var c = { el: item, rx: 0, ry: 0, tgx: 0, tgy: 0, lift: 0, tlift: 0 };
    cards.push(c);
    card.addEventListener('pointerenter', function () { c.tlift = -10; glass.classList.add('is-hover'); wake(); });
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var px = clamp01((e.clientX - r.left) / r.width), py = clamp01((e.clientY - r.top) / r.height);
      c.tgy = (px - 0.5) * 30;    // -15° a 15°
      c.tgx = (0.5 - py) * 30;
      var m = glass.getBoundingClientRect();
      glass.style.setProperty('--mx', (clamp01((e.clientX - m.left) / m.width) * 100).toFixed(1) + '%');
      glass.style.setProperty('--my', (clamp01((e.clientY - m.top) / m.height) * 100).toFixed(1) + '%');
      wake();
    });
    card.addEventListener('pointerleave', function () {
      c.tgx = 0; c.tgy = 0; c.tlift = 0;   // volta ao repouso (restingState 50 no Alien)
      glass.classList.remove('is-hover');
      wake();
    });
  }

  /* ---------- Textos e links vindos de data.js ---------- */
  var CFG = DATA.config || {};
  // rodada 86: o que está entre **asteriscos** no painel fica em destaque (.kw), ex.: "sou **tatuador**"
  function rico(el, txt) { el.innerHTML = esc(txt || '').replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>'); }
  $$('[data-text]').forEach(function (el) { rico(el, CFG[el.getAttribute('data-text')]); });
  // lista de parágrafos (ex.: bio do Sobre)
  $$('[data-paras]').forEach(function (el) {
    (CFG[el.getAttribute('data-paras')] || []).forEach(function (t) { var p = document.createElement('p'); rico(p, t); el.appendChild(p); });
  });

  /* ---------- Sobre (rodada 60): foto do Marco, do painel ---------- */
  var sobreFoto = $('#sobre-foto');
  if (sobreFoto && CFG.foto_sobre) sobreFoto.innerHTML = '<img src="' + esc(caminho(CFG.foto_sobre)) + '" alt="' + esc(t('Marco Surreal')) + '" loading="lazy" decoding="async">';

  // rodada 63: Instagram, e-mail e WhatsApp embaixo do texto do Sobre
  var sobreCanais = $('#sobre-canais');
  if (sobreCanais) {
    sobreCanais.innerHTML = [
      // rodada 86: botões maiores, coloridos e com ícone (pedido do Marco: "mais chamativos")
      CFG.whatsapp && { href: waLink(''), label: 'WhatsApp', ext: true, cls: 'whats',
        ico: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.2 7.8c-.4 0-.9.4-.9 1.2 0 2.6 3.1 5.9 5.9 5.9.8 0 1.2-.5 1.2-.9l-.3-1.1-1.6-.6-.8.9c-1-.4-2.1-1.5-2.5-2.5l.9-.8-.6-1.6z" fill="currentColor"/>' },
      CFG.instagram && { href: CFG.instagram, label: 'Instagram', ext: true, cls: 'insta',
        ico: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>' },
      CFG.email && { href: 'mailto:' + CFG.email, label: t('E-mail'), cls: 'email',
        ico: '<rect x="3" y="5.5" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3.6 6.4 8.4 6.6 8.4-6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' }
    ].filter(Boolean).map(function (l) {
      return '<a class="btn btn--canal btn--' + l.cls + '" href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + l.ico + '</svg><span>' + esc(l.label) + '</span></a>';
    }).join('');
  }

  /* ---------- Rodada 86: link para uma seção (#topo, #sobre, #contato) cai no lugar certo ----------
     O Marco clicava em Sobre e às vezes parava nos Trabalhos: a página ainda estava crescendo (fotos e grades chegando)
     enquanto rolava, ou ele vinha de outra página (../#sobre) e o navegador pulava antes do conteúdo existir.
     Agora o site rola até a seção e, por 4 s, se a página mudar de altura, acerta a posição. Para se a pessoa rolar. */
  (function () {
    var alvo = null, fim = 0, ultimoY = -1, parado = 0, timer = null;
    var folga = function () { return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; };
    var solta = function () { alvo = null; clearInterval(timer); timer = null; };
    ['wheel', 'touchmove', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (alvo) solta(); }, { passive: true }); });
    var confere = function () {
      if (!alvo || Date.now() > fim) { solta(); return; }
      var y = window.scrollY;
      parado = Math.abs(y - ultimoY) < 1 ? parado + 1 : 0; ultimoY = y;
      if (parado < 2) return; // ainda rolando (rolagem suave)
      var d = alvo.getBoundingClientRect().top - folga();
      if (Math.abs(d) > 3) { window.scrollTo({ top: y + d, behavior: 'instant' }); parado = 0; }
    };
    var vaiPara = function (el, suave) {
      alvo = el; fim = Date.now() + 4000; ultimoY = -1; parado = 0;
      el.scrollIntoView({ behavior: suave && !reduceMotion ? 'smooth' : 'instant', block: 'start' });
      clearInterval(timer); timer = setInterval(confere, 120);
    };
    var secao = function (hash) {
      if (!/^#[a-z][\w-]*$/i.test(hash || '')) return null; // #tatuagem=... é do visor das tatuagens
      var el = document.getElementById(hash.slice(1));
      return el && /^(SECTION|FOOTER)$/.test(el.tagName) ? el : null;
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search) return;
      var el = secao(u.hash);
      if (!el) return;
      e.preventDefault();
      if (location.hash !== u.hash) history.pushState(null, '', u.hash);
      linguaLinks();
      vaiPara(el, true);
    });
    var chegou = secao(location.hash);
    if (chegou) vaiPara(chegou, false);
  })();

  /* ---------- Capa (rodada 59): o que passa atrás do título da página inicial ----------
     Com o "Vídeo da capa" preenchido no painel, entra o vídeo (sem som, em loop). Enquanto ele estiver vazio,
     passam devagar, em duas fileiras, as capas dos trabalhos (tatuagem, design e cerâmica misturados). */
  var capaFundo = $('#capa-fundo');
  if (capaFundo) {
    var mosaico = function () {
      var cats = {}, ordem = [];
      (DATA.trabalhos || []).forEach(function (tb) {
        if (!tb.imagem || /^marco surreal$/i.test(tb.titulo || '')) return; // a identidade visual repetiria a logo da capa
        var c = tb.categoria || 'outro';
        if (!cats[c]) { cats[c] = []; ordem.push(c); }
        cats[c].push(tb);
      });
      // uma de cada área por vez, para as fileiras não ficarem só com um tipo de trabalho
      var fotos = [];
      for (var k = 0; fotos.length < 12 && ordem.some(function (c) { return cats[c][k]; }); k++) {
        ordem.forEach(function (c) { if (cats[c][k] && fotos.length < 12) fotos.push(cats[c][k]); });
      }
      if (!fotos.length) return;
      var meio = Math.ceil(fotos.length / 2);
      var fila = function (lista, volta) {
        var imgs = lista.map(function (tb) { return '<img src="' + esc(caminho(tb.imagem)) + '" alt="" decoding="async">'; }).join('');
        return '<div class="capa-fila' + (volta ? ' capa-fila--volta' : '') + '">' + imgs + imgs + '</div>'; // repetida: a volta emenda sem pulo
      };
      capaFundo.innerHTML = '<div class="capa-mosaico">' + fila(fotos.slice(0, meio)) + fila(fotos.slice(meio).length ? fotos.slice(meio) : fotos, true) + '</div>';
    };
    /* Rodada 74: o vídeo feito para o site (pedido do Marco: o mais leve e fluido possível, com o véu já composto).
       - Duas versões: "Vídeo da capa (computador)", deitado, para telas deitadas, e "Vídeo da capa (celular)", em pé,
         para telas em pé. Girou a tela, troca de versão.
       - Os vídeos preparados ficam em assets/video/ e cada um tem ao lado versões mais leves com o mesmo nome:
         "-av1" e "-hevc". Entra a mais leve que o aparelho toca no próprio chip (mediaCapabilities: smooth e
         powerEfficient); se nenhuma, o .mp4 do painel (H.264, que qualquer aparelho toca leve). Vídeo enviado pelo
         painel (assets/img/fotos/) entra direto, sem procurar versões.
       - O véu verde da capa já vem dentro do vídeo: com vídeo, o .capa-veu sai (classe capa--video).
       - Entra com um fade quando começa a tocar; para quando a capa sai da tela e volta a tocar quando ela volta.
       - Com "reduzir movimento" ligado ou vídeo que não abre, passam as capas dos trabalhos, como sem vídeo.
       - Rodada 84: navegador que não deixa tocar sozinho (ex.: iPhone em modo de pouca bateria, economia de dados):
         passam as capas dos trabalhos e o vídeo entra no primeiro toque na tela (tocar dentro de um toque é permitido). */
    var emPe = window.matchMedia('(orientation: portrait)');
    var videoDaTela = function () {
      var s = emPe.matches ? CFG.video_capa_celular || CFG.video_capa : CFG.video_capa || CFG.video_capa_celular;
      return s ? caminho(s) : '';
    };
    var VERSOES = [ // da mais leve para a menos leve; o número é o nível do vídeo (em pé | deitado)
      { fim: '-av1.mp4', codec: function (pe) { return 'av01.0.' + (pe ? '05' : '08') + 'M.08'; } },
      { fim: '-hevc.mp4', codec: function (pe) { return 'hvc1.1.6.L' + (pe ? '93' : '120') + '.90'; } }
    ];
    var escolheVideo = function (pronto) {
      var base = videoDaTela(), pe = emPe.matches, mc = navigator.mediaCapabilities;
      if (!/(^|\/)assets\/video\/[^\/]+\.mp4$/.test(base) || !mc || !mc.decodingInfo) return pronto(base);
      Promise.all(VERSOES.map(function (v) {
        try {
          return mc.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="' + v.codec(pe) + '"',
            width: pe ? 720 : 1600, height: pe ? 1280 : 900, bitrate: 1000000, framerate: 30 } })
            .then(function (r) { return r && r.supported && r.smooth && r.powerEfficient; }, function () { return false; });
        } catch (e) { return false; }
      })).then(function (ok) {
        for (var i = 0; i < VERSOES.length; i++) if (ok[i]) return pronto(base.replace(/\.mp4$/, VERSOES[i].fim));
        pronto(base);
      }, function () { pronto(base); });
    };
    if (videoDaTela() && !reduceMotion) {
      var capaEl = capaFundo.parentNode, vid = document.createElement('video'), vidFora = false;
      vid.muted = true; vid.defaultMuted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
      ['muted', 'playsinline', 'disablepictureinpicture', 'disableremoteplayback'].forEach(function (a) { vid.setAttribute(a, ''); });
      var semVideo = function (bloqueado) {
        if (!vid.parentNode) return;
        var era = vid.getAttribute('src');
        vid.removeAttribute('src'); vid.load(); capaFundo.removeChild(vid);
        capaEl.classList.remove('capa--video'); mosaico();
        if (bloqueado && era) esperaToque(era);
      };
      var esperaToque = function (s) {
        var EVS = ['touchend', 'click', 'keydown'];
        var volta = function () {
          EVS.forEach(function (ev) { document.removeEventListener(ev, volta, true); });
          if (vid.parentNode) return;
          capaFundo.innerHTML = ''; vid.classList.remove('is-pronto');
          capaFundo.appendChild(vid); capaEl.classList.add('capa--video');
          vid.src = s;
          var p = vid.play();
          if (p && p.then) p.then(function () { if (vidFora) vid.pause(); }, function () { semVideo(false); });
        };
        EVS.forEach(function (ev) { document.addEventListener(ev, volta, true); });
      };
      var tocar = function () {
        if (vidFora || !vid.getAttribute('src')) return;
        var p = vid.play();
        if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') semVideo(true); });
      };
      var poe = function (s) { vid.classList.remove('is-pronto'); vid.src = s; tocar(); };
      vid.addEventListener('playing', function () { vid.classList.add('is-pronto'); });
      vid.addEventListener('error', function () { // versão leve que não abriu tenta o .mp4 do painel; esse também não: capas dos trabalhos
        if (!vid.parentNode) return;
        if (vid.getAttribute('src') !== videoDaTela()) poe(videoDaTela()); else semVideo();
      });
      capaEl.classList.add('capa--video');
      capaFundo.appendChild(vid);
      escolheVideo(poe);
      var trocaFormato = function () {
        if (vid.parentNode) escolheVideo(function (s) { if (vid.getAttribute('src') !== s) poe(s); });
      };
      if (emPe.addEventListener) emPe.addEventListener('change', trocaFormato); else if (emPe.addListener) emPe.addListener(trocaFormato);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          vidFora = !es[es.length - 1].isIntersecting;
          if (!vid.parentNode) return;
          if (vidFora) vid.pause(); else tocar();
        }).observe(capaEl);
      }
    } else mosaico();
  }

  function waLink(text) {
    return 'https://wa.me/' + CFG.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  // Só entram links que existem de verdade: nada de "#" quebrado
  var socials = [
    CFG.instagram && { href: CFG.instagram, label: '#INSTAGRAM' },
    CFG.behance && { href: CFG.behance, label: '#BEHANCE' },
    CFG.spotify && { href: CFG.spotify, label: '#SPOTIFY' },
    CFG.pinterest && { href: CFG.pinterest, label: '#PINTEREST' }
  ].filter(Boolean);
  var contacts = [
    CFG.email && { href: 'mailto:' + CFG.email, label: CFG.email },
    CFG.whatsapp && { href: waLink(''), label: 'WhatsApp ' + (LINGUA === 'pt' ? '' : '+55 ') + fmtPhone(CFG.whatsapp) }
  ].filter(Boolean);
  // '5562982869136' → '(62) 98286-9136'
  function fmtPhone(n) {
    var m = String(n).replace(/\D/g, '').replace(/^55/, '').match(/^(\d{2})(\d{4,5})(\d{4})$/);
    return m ? '(' + m[1] + ') ' + m[2] + '-' + m[3] : '';
  }
  function linkHTML(l, li) {
    var ext = /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '';
    var a = '<a href="' + esc(l.href) + '"' + ext + '>' + esc(l.label) + '</a>';
    return li ? '<li>' + a + '</li>' : a;
  }
  $$('[data-social]').forEach(function (el) {
    var li = el.tagName === 'UL';
    el.innerHTML = socials.concat(li ? contacts : []).map(function (l) { return linkHTML(l, li); }).join('');
  });
  $$('[data-contact-links]').forEach(function (el) {
    el.innerHTML = contacts.map(function (l) { return linkHTML(l, false); }).join('');
  });

  /* ---------- Modal genérico (ficha de trabalho ou detalhes de produto) ---------- */
  var modal = $('#modal');
  var lastFocus = null;
  function openModal(o) {
    $('#modal-media').innerHTML = media(o.imagem, o.titulo);
    $('#modal-cat').textContent = o.cat;
    $('#modal-title').textContent = o.titulo;
    $('#modal-desc').textContent = o.descricao || '';
    var spec = o.spec || {};
    $('#modal-spec').innerHTML = Object.keys(spec).filter(function (k) { return spec[k]; }).map(function (k) {
      return '<dt>' + esc(k) + '</dt><dd>' + esc(spec[k]) + '</dd>';
    }).join('');
    $('#modal-actions').innerHTML = o.actions || '';
    lastFocus = document.activeElement;
    modal.hidden = false;
    lock(true);
    $('.modal-close', modal).focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    lock(false);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  if (modal) $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });

  /* ---------- Loja: dados e textos de produto ---------- */
  var PROD_CAT = { camiseta: t('Camiseta'), print: 'Print', ecobag: t('Ecobag'), adesivo: t('Adesivo'), ceramica: t('Cerâmica'), objeto: t('Objeto') };
  var PROD_CAT_PL = { camiseta: t('Camisetas'), print: 'Prints', ecobag: t('Ecobags'), adesivo: t('Adesivos'), ceramica: t('Cerâmicas'), objeto: t('Objetos') };
  var DISP = { disponivel: t('Disponível'), esgotado: t('Esgotado'), 'sob-encomenda': t('Sob encomenda') };
  var products = {};
  (DATA.produtos || []).forEach(function (p) { products[p.id] = p; });

  function canBuy(p) { return p.preco != null && p.disponibilidade === 'disponivel' && p.estoque > 0; }
  /** Produto com tamanhos (YouDraw): escolhe o tamanho na página do produto. */
  function temTamanhos(p) { return !!(p.tamanhos && p.tamanhos.length); }
  function priceText(p) {
    if (p.preco == null) return t('Preço a definir');
    var varia = temTamanhos(p) && p.tamanhos.some(function (s) { return s.preco != null && s.preco !== p.preco; });
    return varia ? t('A partir de {preco}', { preco: brl.format(p.preco) }) : brl.format(p.preco);
  }

  /* ---------- [02] Loja: produtos em destaque ---------- */
  // Vitrine: grade de 6 produtos (3 × 2). Se houver mais, ela desliza para o lado (setas, arrastar ou rolar).
  // A mesma animação das 3 fotos da primeira página, em todas as fotos do site:
  // 1) flutuação (keyframes "float", 8s/10s/12s com atrasos diferentes, como .hero-float);
  // 2) cada foto acompanha o mouse com profundidade própria (data-depth), como as camadas do hero.
  // Ficam em invólucros próprios (.drift > .floaty), por isso não cancelam a inclinação,
  // o brilho de vidro e o giro dos cards, que estão na imagem e no card.
  var FLOAT = [['8s', '0s', 1], ['10s', '-3s', 0.6], ['12s', '-6s', -0.8]];
  var floatN = 0;
  function floatOpen() { var f = FLOAT[floatN++ % 3];
    return '<div class="drift" data-depth="' + f[2] + '"><div class="floaty" style="animation-duration:' + f[0] + ';animation-delay:' + f[1] + '">'; }

  // Escamas do fundo alinhadas à página inteira: cada seção/faixa desloca a textura pela sua posição,
  // então o padrão passa contínuo de uma seção para a outra (só a cor muda).
  function alignTexture() {
    $$('.seigaiha').forEach(function (el) {
      var top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty('--sy', (-(top % 24)).toFixed(2) + 'px');
    });
  }
  alignTexture();
  window.addEventListener('load', alignTexture);
  window.addEventListener('resize', alignTexture);
  if (window.ResizeObserver) new ResizeObserver(alignTexture).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignTexture);

  /** Cartão de produto (usado na vitrine da página inicial e na página da loja). */
  function productCard(p) {
    var selo = p.unica ? t('ÚNICA') : ''; // p.unica: a edição em português diz "única" (data.js)
    // categoria (e edição) passam numa faixa sobre a imagem, igual ao "ver detalhes" dos Trabalhos
    var tag = '<span>' + esc((PROD_CAT[p.categoria] || p.categoria) + (p.edicao ? ' · ' + p.edicao : '')) + ' ✦</span>', strip = '';
    for (var i = 0; i < 6; i++) strip += tag;
    return '' +
      '<article class="product" data-cat="' + esc(p.categoria) + '" data-reveal>' +
        (selo ? '<span class="hanko">' + selo + '</span>' : '') +
        (p.demo ? '<span class="demo-tag">DEMO</span>' : '') +
        // clicar na imagem ou no nome abre a página do produto
        floatOpen() + '<a class="product-media tilt" data-tilt href="' + esc(linkProduto(p.id)) + '" aria-label="' + esc(t('Ver detalhes') + ': ' + p.nome) + '" draggable="false">' + media((p.imagens || [])[0], p.nome) +
          '<div class="view-project" aria-hidden="true"><div class="marquee-track"><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div></div></div>' +
        '</a></div></div>' +
        '<h3><a class="product-link" href="' + esc(linkProduto(p.id)) + '">' + esc(p.nome) + '</a></h3>' +
        '<div class="product-foot">' +
          '<span class="price">' + priceText(p) + '</span>' +
          '<span class="product-btns">' +
            (!canBuy(p) ? '' : temTamanhos(p)
              ? (function (rot) { return '<a class="btn btn--small" href="' + esc(linkProduto(p.id)) + '" aria-label="' + esc(rot + ': ' + p.nome) + '">' + esc(rot) + '</a>'; })(p.tamanhos.length > 1 ? t('Ver opções') : t('Ver detalhes'))
              : '<button class="btn btn--small" data-add="' + esc(p.id) + '" aria-label="' + esc(t('Adicionar à sacola') + ': ' + p.nome) + '">' + esc(t('+ Sacola')) + '</button>') +
          '</span>' +
        '</div>' +
      '</article>';
  }

  var shopGrid = $('#shop-grid');
  if (shopGrid) {
  // Página da loja: todos os produtos. Página inicial: só os de destaque, até o limite (data-limite).
  var limite = parseInt(shopGrid.getAttribute('data-limite'), 10) || Infinity;
  var vitrine = (DATA.produtos || []).filter(function (p) { return PAGINA === 'loja' || p.destaque; }).slice(0, limite);
  shopGrid.innerHTML = vitrine.map(productCard).join('');

  // Setas e arrastar com o mouse. As setas só aparecem quando há mais produtos do que cabem na tela.
  var shopPrev = $('#shop-prev'), shopNext = $('#shop-next'), shopNav = $('#shop-nav');
  function shopStep() { return shopGrid.clientWidth; }
  function updateShopNav() {
    if (!shopNav) return;
    var max = shopGrid.scrollWidth - shopGrid.clientWidth;
    shopNav.hidden = max <= 2;
    shopPrev.disabled = shopGrid.scrollLeft <= 2;
    shopNext.disabled = shopGrid.scrollLeft >= max - 2;
  }
  if (shopNav) {
    shopPrev.addEventListener('click', function () { shopGrid.scrollBy({ left: -shopStep(), behavior: 'smooth' }); });
    shopNext.addEventListener('click', function () { shopGrid.scrollBy({ left: shopStep(), behavior: 'smooth' }); });
  }
  shopGrid.addEventListener('scroll', updateShopNav, { passive: true });
  window.addEventListener('resize', updateShopNav);
  var drag = null;
  shopGrid.addEventListener('pointerdown', function (e) {
    if (!shopGrid.classList.contains('vitrine')) return; // arrastar só na vitrine que desliza
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button, a')) return; // no toque, o celular já rola sozinho
    drag = { x: e.clientX, left: shopGrid.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; shopGrid.classList.add('is-dragging'); }
    if (drag.moved) { shopGrid.scrollLeft = drag.left - dx; e.preventDefault(); }
  });
  // depois de arrastar, o clique que vem junto não abre o produto
  shopGrid.addEventListener('click', function (e) { if (shopGrid._dragged) { e.preventDefault(); shopGrid._dragged = false; } }, true);
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    var moved = drag.moved; drag = null;
    shopGrid._dragged = moved;
    shopGrid.classList.remove('is-dragging');
    if (!moved) return;
    // ao soltar, encaixa na coluna mais próxima
    var card = $('.product:not([hidden])', shopGrid);
    var col = card ? card.offsetWidth + parseFloat(getComputedStyle(shopGrid).columnGap || 0) : shopStep();
    shopGrid.scrollTo({ left: Math.round(shopGrid.scrollLeft / col) * col, behavior: 'smooth' });
  });
  shopGrid.addEventListener('dragstart', function (e) { e.preventDefault(); });
  updateShopNav();

  // Botões de categoria: só aparecem as categorias que existem na vitrine, e só se houver mais de uma
  var shopCats = vitrine.map(function (p) { return p.categoria; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
  var shopFilters = $('#shop-filters');
  if (shopFilters && shopCats.length > 1) {
    shopFilters.innerHTML = ['todos'].concat(shopCats).map(function (c, i) {
      return '<button class="filter' + (i ? '' : ' is-active') + '" data-shop-filter="' + esc(c) + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(c === 'todos' ? t('Todos') : (PROD_CAT_PL[c] || c)) + '</button>';
    }).join('');
  } else if (shopFilters) {
    shopFilters.hidden = true;
  }
  if (shopFilters) shopFilters.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-shop-filter]');
    if (!btn) return;
    var f = btn.getAttribute('data-shop-filter'), shown = 0;
    $$('.filter', shopFilters).forEach(function (b) {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    $$('.product', shopGrid).forEach(function (card) {
      var show = f === 'todos' || card.getAttribute('data-cat') === f;
      card.hidden = !show;
      if (show) { shown++; card.classList.add('is-visible'); }
    });
    shopGrid.scrollLeft = 0;
    updateShopNav();
    $('#shop-empty').hidden = shown > 0;
  });
  // loja/?categoria=ceramica já abre com o filtro marcado (links da página do produto)
  var catURL = new URLSearchParams(window.location.search).get('categoria');
  var catBtn = shopFilters && catURL && $('[data-shop-filter="' + catURL.replace(/[^a-z-]/g, '') + '"]', shopFilters);
  if (catBtn) catBtn.click();
  }

  /* ---------- Página do produto (produto/?id=...) ---------- */
  var productPage = $('#product-page');
  if (productPage) {
    var pid = new URLSearchParams(window.location.search).get('id');
    var pp = products[pid];
    if (!pp) {
      productPage.innerHTML = '<div class="pp-missing"><h1 class="section-title">' + t('Produto não encontrado') + '</h1>' +
        '<p class="section-lead">' + t('Esse produto não está mais na loja ou o link está incompleto.') + '</p>' +
        '<a class="btn btn--primary" href="' + INICIO + 'loja/">' + t('Ver a loja') + '</a></div>';
    } else {
      document.title = pp.nome + ' · ' + t('Loja') + ' · Marco Surreal';
      var fotos = (pp.imagens || []).length ? pp.imagens : [''];
      var ppTam = temTamanhos(pp);
      var ppYD = !!pp.youdraw && ppTam && window.Commerce && window.Commerce.connected;
      var ppFmt = ppTam ? pp.tamanhos.map(function (s) { return s.formato; }).filter(function (f, i, a) { return f && a.indexOf(f) === i; }) : [];
      // molduras: uma por formato + cor (ex.: Quadro filete + Preta)
      var ppCores = [];
      if (ppTam) pp.tamanhos.forEach(function (s) {
        if (s.cor && !ppCores.some(function (c) { return c.formato === s.formato && c.cor === s.cor; })) ppCores.push({ formato: s.formato, cor: s.cor, hex: s.cor_hex });
      });
      var ppSpec = {};
      // nos prints da YouDraw (com tamanhos) categoria, edição e disponibilidade só repetiam o que a página já mostra
      if (!ppTam) {
        ppSpec[t('Categoria')] = PROD_CAT[pp.categoria] || pp.categoria;
        ppSpec[t('Edição')] = pp.edicao;
        ppSpec[t('Disponibilidade')] = DISP[pp.disponibilidade] || pp.disponibilidade;
      }
      Object.assign(ppSpec, pp.detalhes || {});
      /* Print da YouDraw (rodada 101): página de compra direta. Nome, texto da obra e preço grande no topo; formato,
         moldura e tamanho em cartões; já abre com uma opção escolhida, então "Comprar agora" funciona de cara;
         confiança (pagamento, produção, frete) logo abaixo do botão; no celular, barra fixa de compra embaixo. */
      function paginaPrint() {
        var TIPOS = {
          poster: { sub: t('Só a impressão'), txt: t('Impresso em papel premium, em alta resolução. Vai enrolado num tubo de papelão duro, para chegar inteiro.') },
          tradicional: { sub: t('Moldura clássica'), txt: t('Moldura tradicional, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.') },
          filete: { sub: t('Moldura fina'), txt: t('Moldura fina e discreta, acrílico na frente e gancho para pendurar. Chega pronto para a parede. O acrílico é leve, transparente como vidro e não quebra no envio.') },
          ecobag: { sub: t('Sacola de algodão'), txt: t('Ecobag de algodão cru (bege), com a estampa na frente.') }
        };
        function tipoDe(s) { return s.tipo || (/filete|slim|fino/i.test(s.formato) ? 'filete' : /tradicional|classic/i.test(s.formato) ? 'tradicional' : /ecobag|tote|bolsa/i.test(s.formato) ? 'ecobag' : 'poster'); }
        var ehEco = pp.categoria === 'ecobag';
        // rodada 104: as miniaturas são só as fotos principais; as da outra proporção (3:4 ou 2:3) aparecem quando o tamanho pede
        var minis = (pp.miniaturas || []).filter(function (i) { return fotos[i]; });
        if (!minis.length) minis = fotos.map(function (f, i) { return i; });
        var umTam = pp.tamanhos.length === 1;
        var fmts = ppFmt.map(function (f) {
          var ss = pp.tamanhos.filter(function (s) { return s.formato === f; });
          var pr = ss.map(function (s) { return s.preco; }).filter(function (v) { return v != null; });
          return { nome: f, tipo: tipoDe(ss[0]), min: pr.length ? Math.min.apply(null, pr) : null };
        });
        var ICO = {
          cadeado: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
          caixa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/></svg>',
          quadro: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="3.5" width="15" height="17"/><rect x="7.5" y="6.5" width="9" height="11"/></svg>'
        };
        var waTxt = ehEco ? t('Oi, Marco! Tenho uma dúvida sobre a ecobag {nome}.', { nome: pp.nome }) : t('Oi, Marco! Tenho uma dúvida sobre o print {nome}.', { nome: pp.nome });
        productPage.innerHTML =
          '<nav class="pk-crumb mono-small" aria-label="' + esc(t('Você está em')) + '"><a href="' + INICIO + 'loja/">' + esc(t('Loja')) + '</a><span aria-hidden="true">/</span><span>' + esc(pp.nome) + '</span></nav>' +
          '<div class="pk">' +
            '<div class="pk-media">' +
              '<div class="pk-main" id="pp-main">' + media(fotos[0], pp.nome) + '</div>' +
              (minis.length > 1 ? '<div class="pk-thumbs">' + minis.map(function (i, k) {
                return '<button type="button" class="pk-thumb' + (i ? '' : ' is-active') + '" data-foto="' + i + '" aria-label="' + t('Foto') + ' ' + (k + 1) + '">' + media(fotos[i], '') + '</button>';
              }).join('') + '</div>' : '') +
            '</div>' +
            '<div class="pk-buy">' +
              '<p class="pk-kicker">' + esc(ehEco ? t('Ecobag de Marco Surreal') : t('Print de Marco Surreal')) + '</p>' +
              '<h1 class="pk-title">' + esc(pp.nome) + '</h1>' +
              (pp.descricao ? '<p class="pk-lede">' + esc(pp.descricao) + '</p>' : '') +
              '<div class="pk-price"><strong id="pp-price">' + priceText(pp) + '</strong><span id="pk-sel"></span></div>' +
              // com um formato só (ecobag) a escolha de formato some; com um tamanho só, a de tamanho também
              '<div class="pk-step"' + (fmts.length < 2 ? ' hidden' : '') + '><p class="pk-label" id="pk-l-fmt">' + esc(t('Formato')) + '</p>' +
                '<div class="pk-opts pk-opts--fmt" role="radiogroup" aria-labelledby="pk-l-fmt">' + fmts.map(function (f, i) {
                  return '<button type="button" class="pk-opt" role="radio" aria-checked="false" data-fmt="' + i + '"><b>' + esc(f.nome) + '</b>' +
                    '<span>' + esc(TIPOS[f.tipo].sub) + '</span>' + (f.min != null ? '<em>' + esc(t('A partir de {preco}', { preco: brl.format(f.min) })) + '</em>' : '') + '</button>';
                }).join('') + '</div></div>' +
              (ppCores.length ? '<div class="pk-step" id="pp-cores"><p class="pk-label" id="pk-l-cor">' + esc(t('Moldura')) + '</p>' +
                '<div class="pk-opts pk-opts--cor" role="radiogroup" aria-labelledby="pk-l-cor">' + ppCores.map(function (c, i) {
                  return '<button type="button" class="pk-opt pk-opt--cor" role="radio" aria-checked="false" data-cor="' + i + '" hidden><i style="background:' + esc(c.hex || 'transparent') + '"></i><b>' + esc(c.cor) + '</b></button>';
                }).join('') + '</div></div>' : '') +
              '<div class="pk-step"' + (umTam ? ' hidden' : '') + '><p class="pk-label" id="pk-l-tam">' + esc(t('Tamanho')) + '</p>' +
                '<div class="pk-opts pk-opts--tam" role="radiogroup" aria-labelledby="pk-l-tam">' + pp.tamanhos.map(function (s, i) {
                  return '<button type="button" class="pk-opt pk-opt--tam" role="radio" aria-checked="false" data-tam="' + i + '" hidden' + (s.preco == null ? ' disabled' : '') + '>' +
                    '<b>' + esc(s.tamanho) + '</b><span>' + (s.preco != null ? brl.format(s.preco) : '') + '</span></button>';
                }).join('') + '</div></div>' +
              '<div class="pk-cta" id="pk-cta">' +
                (ppYD ? '<a class="btn btn--primary pk-comprar" id="pp-comprar" href="#">' + esc(t('Comprar agora')) + '</a>' : '') +
                '<button type="button" class="btn pk-add" data-add="' + esc(pp.id) + '">' + esc(t('Adicionar à sacola')) + '</button>' +
              '</div>' +
              '<p class="form-status" id="pp-status" role="status" aria-live="polite"></p>' +
              '<ul class="pk-trust">' +
                '<li>' + ICO.cadeado + '<span>' + esc(t('Pagamento seguro com Pix ou cartão')) + '</span></li>' +
                '<li>' + ICO.caixa + '<span>' + esc(t('Feito sob encomenda, produzido em 2 a 5 dias úteis. Frete calculado no pagamento, com o seu CEP.')) + '</span></li>' +
                '<li>' + ICO.quadro + '<span id="pk-fmt-txt"></span></li>' +
              '</ul>' +
              (CFG.whatsapp ? '<a class="pk-wa" href="' + esc(waLink(waTxt)) + '" target="_blank" rel="noopener">' + esc(t('Dúvidas? Fale comigo no WhatsApp')) + '</a>' : '') +
            '</div>' +
          '</div>' +
          '<div class="pk-bar" id="pk-bar" aria-hidden="true"><div class="pk-bar-txt"><b>' + esc(pp.nome) + '</b><span id="pk-bar-sel"></span></div>' +
            '<a class="btn btn--primary" id="pk-bar-btn" href="#" tabindex="-1">' + esc(t('Comprar')) + '</a></div>';
        var rel = (DATA.produtos || []).filter(function (q) { return q.id !== pp.id; })
          .sort(function (x, y) { return (y.categoria === pp.categoria) - (x.categoria === pp.categoria); }).slice(0, 4);
        if (rel.length) {
          productPage.insertAdjacentHTML('beforeend', '<div class="pp-related"><h2 class="section-title">' + t('Você também pode gostar') + '</h2>' +
            '<div class="shop-grid vitrine vitrine--linha" id="pp-related">' + rel.map(productCard).join('') + '</div></div>');
        }
        var ppAdd = $('.pk-add', productPage), ppBuy = $('#pp-comprar'), bar = $('#pk-bar'), barBtn = $('#pk-bar-btn');
        function marca(sel, attr, v) {
          $$(sel, productPage).forEach(function (b) { var on = +b.getAttribute(attr) === v; b.classList.toggle('is-active', on); b.setAttribute('aria-checked', String(on)); });
        }
        function mostraFoto(n) {
          if (n == null || !fotos[n]) return;
          $('#pp-main').innerHTML = media(fotos[n], pp.nome);
          $$('.pk-thumb', productPage).forEach(function (b) { b.classList.toggle('is-active', +b.getAttribute('data-foto') === n); });
        }
        var fmtSel = 0, corSel = null, tamSel = null;
        function escolheTamanho(i, semFoto) {
          var s = pp.tamanhos[i], f = fmts[fmtSel];
          tamSel = i;
          marca('[data-tam]', 'data-tam', i);
          var desc = s.formato + (s.cor ? ' · ' + t('moldura {cor}', { cor: s.cor.toLowerCase() }) : '') + ' · ' + s.tamanho;
          $('#pp-price').textContent = brl.format(s.preco);
          $('#pk-sel').textContent = desc;
          $('#pk-bar-sel').textContent = brl.format(s.preco) + ' · ' + desc;
          $('#pk-fmt-txt').textContent = TIPOS[f.tipo].txt;
          ppAdd.setAttribute('data-var', String(s.variante != null ? s.variante : i));
          if (ppBuy && s.variante != null) {
            var link = window.Commerce.linkDireto({ youdraw: { produto: s.produto || pp.youdraw, variante: s.variante } });
            ppBuy.href = link; barBtn.href = link;
            ppBuy.textContent = t('Comprar agora') + ' · ' + brl.format(s.preco);
          }
          if (!semFoto) mostraFoto(s.foto);
          $('#pp-status').textContent = '';
        }
        // trocar formato ou moldura mantém o tamanho, se ele existir na combinação nova; senão, o 30x40 (ou o primeiro)
        function atualiza(semFoto) {
          var f = ppFmt[fmtSel];
          marca('[data-fmt]', 'data-fmt', fmtSel);
          var cores = ppCores.map(function (c, i) { return c.formato === f ? i : -1; }).filter(function (i) { return i >= 0; });
          if (cores.indexOf(corSel) < 0) {
            var antes = corSel != null ? ppCores[corSel].cor : null;
            corSel = cores.filter(function (i) { return ppCores[i].cor === antes; })[0];
            if (corSel == null) corSel = cores.length ? cores[0] : null;
          }
          $$('[data-cor]', productPage).forEach(function (b) { b.hidden = cores.indexOf(+b.getAttribute('data-cor')) < 0; });
          if ($('#pp-cores')) $('#pp-cores').hidden = !cores.length;
          marca('[data-cor]', 'data-cor', corSel == null ? -1 : corSel);
          var cor = corSel != null ? ppCores[corSel].cor : '';
          var antesTam = tamSel != null ? pp.tamanhos[tamSel].tamanho : '30x40 cm', novo = null, primeiro = null;
          $$('[data-tam]', productPage).forEach(function (b) {
            var i = +b.getAttribute('data-tam'), s = pp.tamanhos[i], ok = s.formato === f && (s.cor || '') === cor;
            b.hidden = !ok;
            if (ok && s.preco != null) { if (primeiro == null) primeiro = i; if (s.tamanho === antesTam) novo = i; }
          });
          if (novo == null) novo = primeiro;
          if (novo != null) escolheTamanho(novo, semFoto);
        }
        // abre na foto do formato escolhido (fundo transparente, a arte grande); a parede e o detalhe ficam nas miniaturas
        atualiza();
        productPage.addEventListener('click', function (e) {
          var fb = e.target.closest('[data-fmt]');
          if (fb) { fmtSel = +fb.getAttribute('data-fmt'); atualiza(); return; }
          var cb = e.target.closest('[data-cor]');
          if (cb) { corSel = +cb.getAttribute('data-cor'); atualiza(); return; }
          var b = e.target.closest('[data-tam]');
          if (b) { escolheTamanho(+b.getAttribute('data-tam')); return; }
          var th = e.target.closest('[data-foto]');
          if (th) mostraFoto(+th.getAttribute('data-foto'));
        });
        // barra fixa (celular): aparece quando o botão de compra sai da tela, rolando para baixo
        if (bar && 'IntersectionObserver' in window) {
          new IntersectionObserver(function (en) {
            var fora = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
            bar.classList.toggle('is-on', fora);
            bar.setAttribute('aria-hidden', String(!fora));
            barBtn.tabIndex = fora ? 0 : -1;
          }).observe($('#pk-cta'));
        }
      }
      if (ppTam && ppFmt.length) { paginaPrint(); } else {
      productPage.innerHTML =
        '<a class="pp-back mono-small" href="' + INICIO + 'loja/"><svg class="arw" viewBox="0 0 20 12" aria-hidden="true"><path d="M19 6H2M7 1 2 6l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + t('Voltar para a loja') + '</a>' +
        '<a class="pp-crumb mono-small" href="' + INICIO + 'loja/?categoria=' + encodeURIComponent(pp.categoria) + '">' + esc(t('Ver {cat}', { cat: (PROD_CAT_PL[pp.categoria] || pp.categoria).toLowerCase() })) + '</a>' +
        '<div class="pp-grid">' +
          '<div class="pp-media">' +
            '<div class="pp-main" id="pp-main">' + media(fotos[0], pp.nome) + '</div>' +
            (fotos.length > 1 ? '<div class="pp-thumbs">' + fotos.map(function (f, i) {
              return '<button class="pp-thumb' + (i ? '' : ' is-active') + '" data-foto="' + i + '" aria-label="' + t('Foto') + ' ' + (i + 1) + '">' + media(f, pp.nome) + '</button>';
            }).join('') + '</div>' : '') +
          '</div>' +
          '<div class="pp-info">' +
            '<span class="mono-tag">#' + esc(t('Loja').toUpperCase()) + ' · ' + esc((PROD_CAT[pp.categoria] || pp.categoria).toUpperCase()) + (pp.demo ? ' · DEMO' : '') + '</span>' +
            '<h1 class="pp-title">' + esc(pp.nome) + '</h1>' +
            '<p class="pp-price" id="pp-price">' + priceText(pp) + '</p>' +
            // escolha em 3 passos (como na YouDraw): formato (pôster, quadro tradicional, quadro filete) > moldura (cor, só nos quadros) > tamanho com o preço
            (ppFmt.length ? '<div class="pp-sizes" role="radiogroup" aria-label="' + esc(t('Formato')) + '">' +
              '<span class="mono-small">' + esc(t('Formato')) + '</span>' +
              ppFmt.map(function (f, i) {
                return '<button type="button" class="filter" role="radio" aria-checked="false" data-fmt="' + i + '">' + esc(f) + '</button>';
              }).join('') + '</div>' : '') +
            (ppCores.length ? '<div class="pp-sizes" id="pp-cores" role="radiogroup" aria-label="' + esc(t('Moldura')) + '">' +
              '<span class="mono-small">' + esc(t('Moldura')) + '</span>' +
              ppCores.map(function (c, i) {
                return '<button type="button" class="filter pp-cor" role="radio" aria-checked="false" data-cor="' + i + '" hidden>' +
                  '<i style="background:' + esc(c.hex || 'transparent') + '"></i>' + esc(c.cor) + '</button>';
              }).join('') + '</div>' : '') +
            (ppTam ? '<div class="pp-sizes" role="radiogroup" aria-label="' + esc(t('Tamanho')) + '">' +
              '<span class="mono-small">' + esc(t('Tamanho')) + '</span>' +
              pp.tamanhos.map(function (s, i) {
                return '<button type="button" class="filter pp-tam" role="radio" aria-checked="false" data-tam="' + i + '"' + (s.preco == null ? ' disabled' : '') +
                  (ppFmt.length ? ' hidden' : '') + '>' + esc(s.tamanho) + (s.preco != null ? '<small>' + brl.format(s.preco) + '</small>' : '') + '</button>';
              }).join('') + '</div>' : '') +
            (pp.descricao ? '<p class="pp-desc">' + esc(pp.descricao) + '</p>' : '') +
            '<dl class="spec">' + Object.keys(ppSpec).filter(function (k) { return ppSpec[k]; }).map(function (k) {
              return '<dt>' + esc(k) + '</dt><dd>' + esc(ppSpec[k]) + '</dd>';
            }).join('') + '</dl>' +
            '<div class="pp-actions">' +
              (canBuy(pp) ? '<button class="btn btn--primary" data-add="' + esc(pp.id) + '"' + (ppTam ? ' disabled' : '') + '>' + esc(t('+ Sacola')) + '</button>' +
                  (ppYD ? '<a class="btn" id="pp-comprar" href="#" aria-disabled="true">' + esc(t('Comprar agora')) + '</a>' : '')
                : '<p class="mono-small">' + (pp.preco == null ? t('Preço a definir. Fale comigo para saber mais.') : (DISP[pp.disponibilidade] || '')) + '</p>') +
              '<a class="btn" href="' + INICIO + '#contato">' + t('Tirar dúvidas') + '</a>' +
            '</div>' +
            (ppYD ? '<p class="pp-note mono-small">' + esc(t('Feito e enviado pela YouDraw. O pagamento (Pix ou cartão) e o frete ficam no checkout seguro da YouDraw.')) + '</p>' : '') +
            (ppTam ? '<p class="form-status" id="pp-status" role="status" aria-live="polite"></p>' : '') +
          '</div>' +
        '</div>';
      // Você também pode gostar: primeiro os da mesma categoria, depois os outros (até 3)
      var rel = (DATA.produtos || []).filter(function (q) { return q.id !== pp.id; })
        .sort(function (x, y) { return (y.categoria === pp.categoria) - (x.categoria === pp.categoria); }).slice(0, 3);
      if (rel.length) {
        productPage.insertAdjacentHTML('beforeend', '<div class="pp-related"><h2 class="section-title">' + t('Você também pode gostar') + '</h2>' +
          '<div class="shop-grid vitrine vitrine--linha" id="pp-related">' + rel.map(productCard).join('') + '</div></div>');
      }
      // Tamanhos: escolher um tamanho troca o preço e libera "+ Sacola" e "Comprar agora" (link direto do checkout da YouDraw)
      var ppAdd = $('.pp-actions [data-add]', productPage), ppBuy = $('#pp-comprar');
      function marca(sel, attr, v) {
        $$(sel, productPage).forEach(function (b) { var on = +b.getAttribute(attr) === v; b.classList.toggle('is-active', on); b.setAttribute('aria-checked', String(on)); });
      }
      function mostraFoto(n) {
        if (n == null || !fotos[n]) return;
        $('#pp-main').innerHTML = media(fotos[n], pp.nome);
        $$('.pp-thumb', productPage).forEach(function (b) { b.classList.toggle('is-active', +b.getAttribute('data-foto') === n); });
      }
      var tamSel = null;
      function escolheTamanho(i) {
        var s = pp.tamanhos[i];
        tamSel = i;
        marca('[data-tam]', 'data-tam', i);
        $('#pp-price').textContent = brl.format(s.preco);
        if (ppAdd) { ppAdd.disabled = false; ppAdd.setAttribute('data-var', String(s.variante != null ? s.variante : i)); }
        if (ppBuy && s.variante != null) {
          ppBuy.href = window.Commerce.linkDireto({ youdraw: { produto: s.produto || pp.youdraw, variante: s.variante } });
          ppBuy.removeAttribute('aria-disabled');
        }
        mostraFoto(s.foto);
        $('#pp-status').textContent = '';
      }
      // formato e moldura escolhidos; trocar um deles mantém o mesmo tamanho, se ele existir na combinação nova
      var fmtSel = 0, corSel = null;
      function atualiza() {
        var f = ppFmt[fmtSel];
        marca('[data-fmt]', 'data-fmt', fmtSel);
        var cores = ppCores.map(function (c, i) { return c.formato === f ? i : -1; }).filter(function (i) { return i >= 0; });
        if (cores.indexOf(corSel) < 0) {
          // mesma cor no formato novo (preta continua preta), senão a primeira
          var antes = corSel != null ? ppCores[corSel].cor : null;
          corSel = cores.filter(function (i) { return ppCores[i].cor === antes; })[0];
          if (corSel == null) corSel = cores.length ? cores[0] : null;
        }
        $$('[data-cor]', productPage).forEach(function (b) { b.hidden = cores.indexOf(+b.getAttribute('data-cor')) < 0; });
        if ($('#pp-cores')) $('#pp-cores').hidden = !cores.length;
        marca('[data-cor]', 'data-cor', corSel == null ? -1 : corSel);
        var cor = corSel != null ? ppCores[corSel].cor : '';
        var antesTam = tamSel != null ? pp.tamanhos[tamSel].tamanho : null, novo = null, deste = [];
        $$('[data-tam]', productPage).forEach(function (b) {
          var i = +b.getAttribute('data-tam'), s = pp.tamanhos[i], ok = s.formato === f && (s.cor || '') === cor;
          b.hidden = !ok;
          if (ok) { deste.push(s); if (s.tamanho === antesTam) novo = i; }
        });
        if (novo != null) { escolheTamanho(novo); return; }
        tamSel = null;
        marca('[data-tam]', 'data-tam', -1);
        if (ppAdd) ppAdd.disabled = true;
        if (ppBuy) { ppBuy.setAttribute('href', '#'); ppBuy.setAttribute('aria-disabled', 'true'); }
        var precos = deste.map(function (s) { return s.preco; }).filter(function (v) { return v != null; });
        if (precos.length) $('#pp-price').textContent = t('A partir de {preco}', { preco: brl.format(Math.min.apply(null, precos)) });
        mostraFoto(deste.length ? deste[0].foto : null);
      }
      if (ppFmt.length) atualiza();
      if (ppTam) productPage.addEventListener('click', function (e) {
        var fb = e.target.closest('[data-fmt]');
        if (fb) { fmtSel = +fb.getAttribute('data-fmt'); atualiza(); return; }
        var cb = e.target.closest('[data-cor]');
        if (cb) { corSel = +cb.getAttribute('data-cor'); atualiza(); return; }
        var b = e.target.closest('[data-tam]');
        if (b) { escolheTamanho(+b.getAttribute('data-tam')); return; }
        if (e.target.closest('#pp-comprar[aria-disabled], [data-add][disabled]')) {
          e.preventDefault();
          var st = $('#pp-status');
          st.className = 'form-status err';
          st.textContent = t('Escolha um tamanho.');
        }
      });
      productPage.addEventListener('click', function (e) {
        var t = e.target.closest('[data-foto]');
        if (!t) return;
        $('#pp-main').innerHTML = media(fotos[+t.getAttribute('data-foto')], pp.nome);
        $$('.pp-thumb', productPage).forEach(function (b) { b.classList.toggle('is-active', b === t); });
      });
      }
    }
  }

  /* ---------- [03] Trabalhos selecionados ---------- */
  var CATEGORIAS = { tatuagem: t('Tatuagem'), design: t('Design'), ceramica: t('Cerâmica') };
  var works = {};
  function linkTrabalho(id) { return INICIO + 'trabalho/?id=' + encodeURIComponent(id); }
  /** Card de trabalho (página de trabalhos, inicial e "outros trabalhos" na página do projeto).
      Com blocos, o card leva à página do projeto; sem blocos, abre a janela de detalhes como antes. */
  function workCard(p) {
    works[p.id] = p;
    var pagina = p.blocos && p.blocos.length;
    var tattoo = ehTatuagem(p); // tatuagem abre o visor por cima da página, sem sair dela
    var m = media(p.imagem, p.titulo);
    var strip = '';
    var rotulo = tattoo ? (p.blocos.length > 1 ? 'VER PROJETO' : 'VER FOTOS') : (pagina ? 'VER PROJETO' : 'VER DETALHES');
    for (var i = 0; i < 6; i++) strip += '<span>' + t(rotulo) + ' ✦</span>';
    return '' +
      '<article class="card" data-cat="' + esc(p.categoria) + '" data-reveal>' +
        '<div class="card-item">' +
          floatOpen() + '<div class="card-media glass">' + m +
            '<div class="view-project" aria-hidden="true"><div class="marquee-track"><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div></div></div>' +
          '</div></div></div>' +
          '<div class="card-info">' +
            '<div class="card-title-wrap"><h3 class="card-title">' + esc(p.titulo) + (p.subtitulo ? ' <span class="card-sub">(' + esc(p.subtitulo) + ')</span>' : '') + '</h3></div>' +
            '<span class="card-meta">' + esc(p.tipo || CATEGORIAS[p.categoria] || p.categoria) + (p.ano ? ' · ' + esc(p.ano) : '') + '</span>' +
          '</div>' +
        '</div>' +
        (tattoo
          ? '<a class="card-open" href="' + esc(linkTrabalho(p.id)) + '" data-tatuagem="' + esc(p.id) + '" aria-haspopup="dialog" aria-label="' + esc(t('Ver as fotos') + ': ' + p.titulo) + '"></a>'
          : pagina
          ? '<a class="card-open" href="' + esc(linkTrabalho(p.id)) + '" aria-label="' + esc(t('Ver o projeto') + ': ' + p.titulo) + '"></a>'
          : '<button class="card-open" data-id="' + esc(p.id) + '" aria-label="' + esc(t('Ver detalhes') + ': ' + p.titulo) + '"></button>') +
      '</article>';
  }
  var grid = $('#portfolio-grid');
  if (grid) {
  // Página de trabalhos: todos. Página inicial: os de destaque, até o limite (data-limite).
  var selected = (DATA.trabalhos || []).filter(function (t) { return PAGINA === 'trabalhos' || t.destaque; })
    .slice(0, parseInt(grid.getAttribute('data-limite'), 10) || Infinity);
  // Rodada 60: na página inicial os trabalhos são sorteados a cada visita (todos os que têm foto, não só os de destaque),
  // uma área de cada vez (tatuagem, design, cerâmica...), para a grade não ficar só com um tipo. Sorteio simples, sem custo.
  var mistura = function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = l[i]; l[i] = l[j]; l[j] = x; } return l; };
  // rodada 69: na página de trabalhos a ordem também é sorteada a cada visita
  if (PAGINA === 'trabalhos') selected = mistura(selected);
  if (PAGINA !== 'trabalhos') {
    var porArea = {}, areas = [];
    (DATA.trabalhos || []).forEach(function (tb) {
      if (!tb.imagem || tb.categoria !== 'tatuagem') return; // rodada 62: por enquanto só tatuagens
      var c = tb.categoria || 'outro';
      if (!porArea[c]) { porArea[c] = []; areas.push(c); }
      porArea[c].push(tb);
    });
    areas = mistura(areas);
    areas.forEach(function (c) { porArea[c] = mistura(porArea[c]); });
    var lim = parseInt(grid.getAttribute('data-limite'), 10) || 9, sorteio = [];
    for (var k = 0; sorteio.length < lim && areas.some(function (c) { return porArea[c][k]; }); k++) {
      areas.forEach(function (c) { if (porArea[c][k] && sorteio.length < lim) sorteio.push(porArea[c][k]); });
    }
    if (sorteio.length) selected = sorteio;
  }
  grid.innerHTML = selected.map(workCard).join('');
  // Rodada 44: apresentação das tatuagens (painel: Textos e contatos). Aparece com o filtro Tatuagem marcado.
  var tatIntro = $('#tat-intro');
  if (tatIntro && CFG.apresentacao_tatuagem) tatIntro.innerHTML = paragrafos(CFG.apresentacao_tatuagem);

  $$('.portfolio .filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter'), shown = 0;
      // Rodada 52: a aba escolhida fica no endereço (?filtro=tatuagem). Atualizar a página ou mandar o link mantém a aba.
      if (PAGINA === 'trabalhos') {
        var u = new URL(window.location.href);
        if (f === 'todos') u.searchParams.delete('filtro'); else u.searchParams.set('filtro', f);
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
      $$('.portfolio .filter').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      $$('.card', grid).forEach(function (card) {
        var show = f === 'todos' || card.getAttribute('data-cat') === f;
        card.hidden = !show;
        if (show) { shown++; card.classList.add('is-visible'); }
      });
      $('#portfolio-empty').hidden = shown > 0;
      if (tatIntro) tatIntro.hidden = !(f === 'tatuagem' && CFG.apresentacao_tatuagem);
    });
  });
  // trabalhos/?filtro=tatuagem já abre com o filtro marcado
  var filtroURL = new URLSearchParams(window.location.search).get('filtro');
  var filtroBtn = filtroURL && $('.portfolio .filter[data-filter="' + filtroURL.replace(/[^a-z]/g, '') + '"]');
  if (filtroBtn) filtroBtn.click();

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('button.card-open'); // os cards com página própria são links
    if (!btn) return;
    var p = works[btn.getAttribute('data-id')];
    var prod = p.produtoId && products[p.produtoId];
    var actions = prod ? '<p class="mono-small">' + t('Disponível na loja') + ' · ' + priceText(prod) + '</p><a class="btn btn--primary" href="' + esc(linkProduto(prod.id)) + '">' + t('Ver na loja') + '</a>' : '';
    var spec = {};
    spec[t('Ano')] = p.ano;
    spec[t('Tipo')] = p.tipo;
    openModal({
      imagem: p.imagem, titulo: p.titulo, descricao: p.descricao,
      cat: '#' + (CATEGORIAS[p.categoria] || p.categoria).toUpperCase(),
      spec: Object.assign(spec, p.ficha || {}), actions: actions
    });
  });
  }

  /* ---------- Página do trabalho (trabalho/?id=...): o projeto inteiro, como no Behance ----------
     Fundo verde-limão (#EDFFBD, o dos projetos dele no Behance), título, descrição e os blocos em ordem.
     Cada bloco é uma linha: fotos lado a lado com a mesma altura, um vídeo ou outro conteúdo incorporado, e/ou texto. */
  /** Texto do painel em parágrafos: linha em branco separa parágrafos; quebra simples vira <br>. */
  function paragrafos(t) {
    return String(t || '').split(/\n\s*\n/).map(function (par) {
      par = par.trim();
      return par ? '<p>' + esc(par).replace(/\n/g, '<br>') + '</p>' : '';
    }).join('');
  }
  /** Medida da foto pelo nome do arquivo ("…-1400x2154.webp"): a linha já nasce com as proporções certas.
      Foto sem medida no nome (enviada pelo painel) ajusta a linha quando carrega. */
  function medidas(src) {
    var m = /-(\d+)x(\d+)\.\w+$/.exec(src || '');
    return m ? { w: +m[1], h: +m[2] } : null;
  }
  /** Link de vídeo para incorporar: YouTube e Vimeo viram o player deles; os outros (Behance, comparador) ficam como estão. */
  function embedUrl(u) {
    var m = /(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/.exec(u);
    if (m) return 'https://www.youtube.com/embed/' + m[1];
    m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(u);
    return m ? 'https://player.vimeo.com/video/' + m[1] : u;
  }
  /** Proporção (largura / altura) da foto; sem medida no nome, 4:5 até ela carregar. */
  function proporcao(src) { var d = medidas(src); return d ? d.w / d.h : 0.8; }
  /** Uma foto da linha: a largura vem da proporção (flex-grow); --r guarda a proporção para o celular. */
  function fotoHtml(src, primeiro, titulo) {
    var d = medidas(src), r = proporcao(src);
    return '<figure class="wp-foto" style="flex-grow:' + (r * 100).toFixed(2) + ';--r:' + r.toFixed(4) + '">' +
      '<img src="' + esc(caminho(src)) + '" alt="' + esc(titulo) + '"' +
      (d ? ' width="' + d.w + '" height="' + d.h + '"' : ' class="wp-sem-medida"') +
      (primeiro ? '' : ' loading="lazy"') + ' decoding="async" /></figure>';
  }
  /** Linha de fotos. Com mais de 4, as fotos vão em sublinhas de até 4 (divididas por igual): no computador
      continuam numa linha só (.wp-sub some); no celular cada sublinha vira uma linha, e todas as fotos ficam com
      a mesma altura, a que faz a sublinha mais larga caber (--wp-soma = soma das proporções dela, --wp-vaos = espaços). */
  function linhaHtml(imgs, primeiro, titulo) {
    function fotos(lista) { return lista.map(function (s) { return fotoHtml(s, primeiro, titulo); }).join(''); }
    if (imgs.length <= 4) return '<div class="wp-linha">' + fotos(imgs) + '</div>';
    var n = Math.ceil(imgs.length / 4), base = Math.floor(imgs.length / n), sobra = imgs.length % n;
    var partes = [], ini = 0, soma = 0, vaos = 0;
    for (var k = 0; k < n; k++) {
      var parte = imgs.slice(ini, ini += base + (k < sobra ? 1 : 0));
      var s = parte.reduce(function (t, src) { return t + proporcao(src); }, 0);
      if (s > soma) { soma = s; vaos = parte.length - 1; }
      partes.push(parte);
    }
    return '<div class="wp-linha wp-linha--muitas" style="--wp-soma:' + soma.toFixed(4) + ';--wp-vaos:' + vaos + '">' +
      partes.map(function (p) { return '<div class="wp-sub">' + fotos(p) + '</div>'; }).join('') + '</div>';
  }
  /** Carrossel (bloco com "carrossel" ligado): uma foto por vez, como um post do Instagram.
      Passa deslizando o dedo (rolagem com encaixe, sem biblioteca), pelas setas, pelos pontos ou pelo teclado.
      Só a primeira foto baixa de cara; as outras quando chegam perto. */
  var SETA_ANT = '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var SETA_PROX = '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="m2 2 8 8-8 8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function carrosselHtml(imgs, primeiro, titulo) {
    var n = imgs.length;
    var fotos = imgs.map(function (s, i) {
      var d = medidas(s);
      return '<figure class="wp-car__foto">' +
        '<img src="' + esc(caminho(s)) + '" alt="' + esc(titulo + ' (' + (i + 1) + '/' + n + ')') + '"' +
        (d ? ' width="' + d.w + '" height="' + d.h + '"' : '') +
        (primeiro && i === 0 ? '' : ' loading="lazy"') + ' decoding="async" draggable="false" /></figure>';
    }).join('');
    var pontos = imgs.map(function (s, i) {
      return '<button type="button" class="wp-car__ponto' + (i ? '' : ' is-on') + '" aria-label="' + esc(t('Foto') + ' ' + (i + 1)) + '"' + (i ? '' : ' aria-current="true"') + '></button>';
    }).join('');
    return '<div class="wp-car" data-car>' +
        '<div class="wp-car__trilho" tabindex="0" role="group" aria-roledescription="' + esc(t('carrossel')) + '" aria-label="' + esc(titulo) + '">' + fotos + '</div>' +
        '<button type="button" class="wp-car__seta wp-car__seta--ant" aria-label="' + esc(t('Foto anterior')) + '" hidden>' + SETA_ANT + '</button>' +
        '<button type="button" class="wp-car__seta wp-car__seta--prox" aria-label="' + esc(t('Próxima foto')) + '">' + SETA_PROX + '</button>' +
        '<span class="wp-car__conta" aria-hidden="true">1/' + n + '</span>' +
      '</div>' +
      '<div class="wp-car__pontos">' + pontos + '</div>';
  }
  function ligaCarrossel(car) {
    var trilho = $('.wp-car__trilho', car), fotos = $$('.wp-car__foto', car);
    var ant = $('.wp-car__seta--ant', car), prox = $('.wp-car__seta--prox', car), conta = $('.wp-car__conta', car);
    var pontos = $$('.wp-car__ponto', car.parentNode), atual = 0;
    function vai(i) {
      i = Math.max(0, Math.min(fotos.length - 1, i));
      trilho.scrollTo({ left: i * trilho.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    function marca() {
      var i = Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth));
      if (i === atual) return;
      atual = i;
      ant.hidden = i === 0; prox.hidden = i === fotos.length - 1;
      conta.textContent = (i + 1) + '/' + fotos.length;
      pontos.forEach(function (p, k) { p.classList.toggle('is-on', k === i); if (k === i) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
      // a próxima foto já vem baixando, para não aparecer em branco
      var seg = fotos[i + 1] && $('img', fotos[i + 1]);
      if (seg) seg.loading = 'eager';
      car.dispatchEvent(new CustomEvent('car:muda', { detail: i })); // o visor de tatuagem troca a legenda
    }
    atual = -1; marca();
    car.passa = function (d) { vai(atual + d); }; // usado pelas setas do teclado no visor
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(marca); }, { passive: true });
    ant.addEventListener('click', function () { vai(atual - 1); });
    prox.addEventListener('click', function () { vai(atual + 1); });
    pontos.forEach(function (p, k) { p.addEventListener('click', function () { vai(k); }); });
    trilho.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); vai(atual + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); vai(atual - 1); }
    });
    // no computador também dá para arrastar com o mouse
    var arr = null;
    trilho.addEventListener('pointerdown', function (e) {
      trilho._arrastou = false;
      if (e.pointerType !== 'mouse' || e.button !== 0 || trilho.classList.contains('is-zoom')) return; // com a foto aproximada, o mouse passeia por ela
      arr = { x: e.clientX, s: trilho.scrollLeft, i: atual };
      trilho.classList.add('is-arrastando');
      trilho.setPointerCapture(e.pointerId);
    });
    trilho.addEventListener('pointermove', function (e) { if (arr) trilho.scrollLeft = arr.s - (e.clientX - arr.x); });
    function solta(e) {
      if (!arr) return;
      var dx = e.clientX - arr.x, i = arr.i;
      trilho._arrastou = Math.abs(dx) > 6; // arrastar não abre a foto grande
      trilho.classList.remove('is-arrastando'); arr = null;
      vai(Math.abs(dx) > 40 ? i + (dx < 0 ? 1 : -1) : i);
    }
    trilho.addEventListener('pointerup', solta);
    trilho.addEventListener('pointercancel', solta);
  }
  function blocoHtml(b, primeiro, titulo) {
    var h = '';
    if (b.carrossel && b.imagens.length > 1) {
      h += carrosselHtml(b.imagens, primeiro, titulo);
      if (b.texto) h += '<div class="wp-texto">' + paragrafos(b.texto) + '</div>';
      return '<div class="wp-bloco wp-bloco--carrossel">' + h + '</div>';
    }
    if (b.imagens.length) h += linhaHtml(b.imagens, primeiro, titulo);
    if (/^https:\/\//.test(b.video)) {
      h += '<div class="wp-video wp-video--' + b.formato + '"><iframe src="' + esc(embedUrl(b.video)) + '" title="' + esc(titulo) + '" loading="lazy"' +
        ' allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
    }
    if (b.texto) h += '<div class="wp-texto">' + paragrafos(b.texto) + '</div>';
    return '<div class="wp-bloco' + (b.imagens.length || b.video ? '' : ' wp-bloco--texto') + '">' + h + '</div>';
  }
  var workPage = $('#work-page');
  if (workPage) {
    var wid = new URLSearchParams(window.location.search).get('id');
    var wk = (DATA.trabalhos || []).filter(function (t) { return t.id === wid; })[0];
    if (!wk) {
      workPage.innerHTML = '<div class="pp-missing"><h1 class="section-title">' + t('Trabalho não encontrado') + '</h1>' +
        '<p class="section-lead">' + t('Esse trabalho não está mais no site ou o link está incompleto.') + '</p>' +
        '<a class="btn btn--primary" href="' + INICIO + 'trabalhos/">' + t('Ver os trabalhos') + '</a></div>';
    } else {
      document.title = wk.titulo + ' · ' + t('Trabalhos') + ' · Marco Surreal';
      var ficha = wk.ficha || {};
      var meta = [wk.tipo || CATEGORIAS[wk.categoria] || wk.categoria, wk.ano].filter(Boolean).join(' · ');
      var campos = Object.keys(ficha).filter(function (k) { return ficha[k]; });
      workPage.innerHTML =
        '<a class="pp-back mono-small" href="' + INICIO + 'trabalhos/"><svg class="arw" viewBox="0 0 20 12" aria-hidden="true"><path d="M19 6H2M7 1 2 6l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + t('Voltar para os trabalhos') + '</a>' +
        '<article class="wp-canvas">' +
          '<header class="wp-head">' +
            '<p class="wp-meta mono-small">' + esc(meta) + '</p>' +
            '<h1 class="wp-title">' + esc(wk.titulo) + '</h1>' +
            (wk.descricao ? '<div class="wp-desc">' + paragrafos(wk.descricao) + '</div>' : '') +
            (campos.length ? '<dl class="wp-ficha">' + campos.map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(ficha[k]) + '</dd></div>'; }).join('') + '</dl>' : '') +
          '</header>' +
          (wk.blocos || []).map(function (b, i) { return blocoHtml(b, i < 2, wk.titulo); }).join('') +
          (/^https:\/\//.test(wk.behance) ? '<footer class="wp-fim"><a class="btn" href="' + esc(wk.behance) + '" target="_blank" rel="noopener">' + t('Ver no Behance') + '</a></footer>' : '') +
        '</article>';
      $$('[data-car]', workPage).forEach(ligaCarrossel);
      $$('img.wp-sem-medida', workPage).forEach(function (im) {
        function ajusta() {
          if (!im.naturalWidth) return;
          im.classList.remove('wp-sem-medida');
          im.parentNode.style.flexGrow = (im.naturalWidth / im.naturalHeight * 100).toFixed(2);
          im.parentNode.style.setProperty('--r', (im.naturalWidth / im.naturalHeight).toFixed(4));
        }
        if (im.complete) ajusta(); else im.addEventListener('load', ajusta, { once: true });
      });
      // outros trabalhos com página (da mesma categoria primeiro)
      var outrosT = (DATA.trabalhos || []).filter(function (t) { return t.id !== wk.id && t.blocos && t.blocos.length; })
        .sort(function (a, b) { return (b.categoria === wk.categoria) - (a.categoria === wk.categoria); }).slice(0, 3);
      if (outrosT.length) {
        workPage.insertAdjacentHTML('beforeend', '<div class="pp-related wp-related"><h2 class="section-title">' + t('Outros trabalhos') + '</h2>' +
          '<div class="portfolio-grid">' + outrosT.map(workCard).join('') + '</div></div>');
      }
    }
  }

  /* Rodada 40: título do card que não cabe numa linha quebra em 2 (sem hífen). Aqui só contamos as linhas para o
     wrap ter a altura certa e a cópia vermelha que sobe no hover ficar logo abaixo. Recalcula quando o card muda de largura. */
  (function () {
    if (!('ResizeObserver' in window)) return;
    function conta(h) {
      var w = h.parentNode, lh = parseFloat(getComputedStyle(h).lineHeight) || 1;
      h.classList.remove('is-corta');
      var n = Math.max(1, Math.round(h.scrollHeight / lh));
      w.style.setProperty('--l', Math.min(n, 2));
      h.classList.toggle('is-corta', n > 2);
    }
    var ro = new ResizeObserver(function (es) { es.forEach(function (e) { var h = $('.card-title', e.target); if (h) conta(h); }); });
    function liga(raiz) { $$('.card-title-wrap', raiz).forEach(function (w) { if (!w._l) { w._l = 1; ro.observe(w.parentNode); } }); }
    liga(document);
    new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) liga(n.parentNode || n); }); }); })
      .observe(document.body, { childList: true, subtree: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { $$('.card-title').forEach(conta); });
  })();

  /* ---------- Visor de tatuagem: as fotos abrem grandes por cima da página, como um post do Instagram ----------
     Pedido do Marco (rodada 29): entrar e sair da página de cada tatuagem cansava. O card da tatuagem abre o visor;
     dentro dele o carrossel passa as fotos e as setas das laterais (no celular, os botões de baixo) passam para a
     tatuagem anterior ou a próxima, sem fechar. Fecha no X, no Esc, clicando fora ou no "voltar" do celular.
     O endereço ganha #tatuagem=<id> (dá para mandar o link). As que têm fotos do processo mostram todas as fotos,
     com a legenda de cada etapa, e um link para as pranchetas. A página trabalho/?id= continua existindo. */
  function ehTatuagem(p) { return !!p && p.categoria === 'tatuagem' && !!(p.blocos && p.blocos.length); }
  var visor = null, visorLista = [], visorAt = -1, visorFoco = null, visorHist = false;
  var X_SVG = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function fotosDe(p) {
    var r = [];
    p.blocos.forEach(function (b) { b.imagens.forEach(function (s, k) { r.push({ src: s, texto: b.texto, legenda: (b.legendas || [])[k] }); }); });
    return r;
  }
  function montaVisor() {
    visor = document.createElement('div');
    visor.className = 'tv'; visor.hidden = true;
    visor.setAttribute('role', 'dialog'); visor.setAttribute('aria-modal', 'true'); visor.setAttribute('aria-labelledby', 'tv-titulo');
    visor.innerHTML = '<div class="tv-fundo" data-tv-fecha></div>' +
      '<button type="button" class="tv-fechar" data-tv-fecha aria-label="' + esc(t('Fechar')) + '">' + X_SVG + '</button>' +
      '<button type="button" class="tv-passa tv-passa--ant" aria-label="' + esc(t('Tatuagem anterior')) + '">' + SETA_ANT + '</button>' +
      '<button type="button" class="tv-passa tv-passa--prox" aria-label="' + esc(t('Próxima tatuagem')) + '">' + SETA_PROX + '</button>' +
      '<div class="tv-post" tabindex="-1"></div>';
    document.body.appendChild(visor);
    $$('[data-tv-fecha]', visor).forEach(function (el) { el.addEventListener('click', function () { fechaVisor(); }); });
    $('.tv-passa--ant', visor).addEventListener('click', function () { mostraTattoo(visorAt - 1); });
    $('.tv-passa--prox', visor).addEventListener('click', function () { mostraTattoo(visorAt + 1); });
    // Rodada 35: clicar numa foto da apresentação do projeto abre a foto grande.
    // Rodada 40: nas tatuagens só de fotos (carrossel tipo Instagram) não abre outra camada: a foto aproxima ali mesmo
    // (pinça no celular; clique no computador). Isso fica em zoomNaFoto().
    visor.addEventListener('click', function (e) {
      if (!e.target.closest('.tv-post--projeto')) return;
      var tr = e.target.closest('.wp-car__trilho'), im;
      if (tr) { // o carrossel prende o mouse ao arrastar, então o clique chega no trilho: abre a foto que está à vista
        if (tr._arrastou) return;
        var fs = $$('.wp-car__foto img', tr);
        im = fs[Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))];
      } else im = e.target.closest('.wp-foto img');
      if (!im) return;
      abreZoom(im.currentSrc || im.src, im.alt);
    });
    visor.addEventListener('keydown', function (e) {
      if (zoomCamada && !zoomCamada.hidden) { if (e.key !== 'Escape') e.preventDefault(); return; }
      // setas do teclado passam as fotos de qualquer ponto do visor (o carrossel já trata quando ele tem o foco)
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.classList.contains('wp-car__trilho')) {
        if ($('.tv-post--projeto', visor)) { e.preventDefault(); mostraTattoo(visorAt + (e.key === 'ArrowRight' ? 1 : -1)); return; }
        var car = $('[data-car]', visor);
        if (car && car.passa) { e.preventDefault(); car.passa(e.key === 'ArrowRight' ? 1 : -1); }
        return;
      }
      if (e.key !== 'Tab') return; // o foco fica dentro do visor
      var f = $$('button:not([hidden]), a[href], [tabindex="0"]', visor).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
  }
  function mostraTattoo(i) {
    if (i < 0 || i >= visorLista.length) return;
    visorAt = i;
    var p = visorLista[i], fotos = fotosDe(p), post = $('.tv-post', visor);
    var ficha = p.ficha || {}, campos = Object.keys(ficha).filter(function (k) { return ficha[k]; });
    var meta = [p.tipo || CATEGORIAS[p.categoria] || p.categoria, p.ano].filter(Boolean).join(' · ');
    // Rodada 31: tatuagem com processo (mais de um bloco) vira uma apresentação no estilo do Behance dentro do
    // próprio visor: rola para baixo para ver as etapas, e as setas continuam passando para a próxima tatuagem.
    var projeto = p.blocos.length > 1;
    post.classList.toggle('tv-post--projeto', projeto);
    if (projeto) {
      post.innerHTML =
        '<article class="wp-canvas tv-canvas">' +
          '<header class="wp-head">' +
            '<p class="wp-meta mono-small">' + esc(meta) + '</p>' +
            '<h2 class="wp-title" id="tv-titulo">' + esc(p.titulo) + (p.subtitulo ? ' <span class="tv-sub mono-small">(' + esc(p.subtitulo) + ')</span>' : '') + '</h2>' +
            (p.descricao ? '<div class="wp-desc">' + paragrafos(p.descricao) + '</div>' : '') +
            (campos.length ? '<dl class="wp-ficha">' + campos.map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(ficha[k]) + '</dd></div>'; }).join('') + '</dl>' : '') +
          '</header>' +
          p.blocos.map(function (b, k) { return blocoHtml(b, k < 2, p.titulo); }).join('') +
          '<p class="tv-conta tv-conta--projeto mono-small">' + esc(t('{a} de {b}', { a: i + 1, b: visorLista.length })) + '</p>' +
        '</article>';
      post.scrollTop = 0;
      $$('[data-car]', post).forEach(ligaCarrossel);
      $$('img.wp-sem-medida', post).forEach(function (im) {
        function ajusta() {
          if (!im.naturalWidth) return;
          im.classList.remove('wp-sem-medida');
          im.parentNode.style.flexGrow = (im.naturalWidth / im.naturalHeight * 100).toFixed(2);
          im.parentNode.style.setProperty('--r', (im.naturalWidth / im.naturalHeight).toFixed(4));
        }
        if (im.complete) ajusta(); else im.addEventListener('load', ajusta, { once: true });
      });
      $('.tv-passa--ant', visor).hidden = i === 0;
      $('.tv-passa--prox', visor).hidden = i === visorLista.length - 1;
      var seg2 = visorLista[i + 1];
      if (seg2) { var pre2 = new Image(); pre2.src = caminho(seg2.imagem || seg2.blocos[0].imagens[0]); }
      if (visorHist) history.replaceState({ tv: p.id }, '', '#tatuagem=' + encodeURIComponent(p.id));
      post.focus({ preventScroll: true }); // setas de cima/baixo e espaço rolam a apresentação
      return;
    }
    post.innerHTML =
      '<div class="tv-midia">' + carrosselHtml(fotos.map(function (f) { return f.src; }), true, p.titulo) + '</div>' +
      '<div class="tv-info">' +
        '<p class="wp-meta mono-small">' + esc(meta) + '</p>' +
        '<h2 class="tv-titulo" id="tv-titulo">' + esc(p.titulo) + (p.subtitulo ? ' <span class="tv-sub mono-small">(' + esc(p.subtitulo) + ')</span>' : '') + '</h2>' +
        (campos.length ? '<dl class="wp-ficha tv-ficha">' + campos.map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(ficha[k]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        (p.descricao ? '<div class="tv-desc">' + paragrafos(p.descricao) + '</div>' : '') + // rodada 44: o texto da tatuagem
        '<div class="tv-texto"></div>' +
        '<p class="tv-conta mono-small">' + esc(t('{a} de {b}', { a: i + 1, b: visorLista.length })) + '</p>' +
      '</div>';
    post.scrollTop = 0;
    var car = $('[data-car]', post), tx = $('.tv-texto', post);
    car.addEventListener('car:muda', function (e) {
      // Rodada 43: a legenda da foto à vista (pronta, detalhe, só o traço...) e, embaixo, o texto da tatuagem
      var f = fotos[e.detail] || {}, s = f.texto;
      tx.innerHTML = (f.legenda ? '<p class="tv-legenda mono-small">' + esc(f.legenda) + '</p>' : '') + (s ? paragrafos(s) : '');
    });
    ligaCarrossel(car);
    zoomNaFoto(car);
    $('.tv-passa--ant', visor).hidden = i === 0;
    $('.tv-passa--prox', visor).hidden = i === visorLista.length - 1;
    // a primeira foto da tatuagem seguinte já vem baixando
    var seg = visorLista[i + 1];
    if (seg) { var pre = new Image(); pre.src = caminho(seg.blocos[0].imagens[0]); }
    if (visorHist) history.replaceState({ tv: p.id }, '', '#tatuagem=' + encodeURIComponent(p.id));
    $('.wp-car__trilho', post).focus({ preventScroll: true });
  }
  /** Zoom na própria foto do carrossel, como no Instagram: no celular, pinça com dois dedos (ao soltar, a foto volta);
      no computador, clique aproxima 2,2x e a foto acompanha o mouse; outro clique (ou passar a foto) afasta. */
  function zoomNaFoto(car) {
    var trilho = $('.wp-car__trilho', car), pin = null, tipo = 'mouse';
    function atualImg() { return $$('.wp-car__foto img', trilho)[Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth))]; }
    function afasta() {
      $$('.wp-car__foto img.is-perto', trilho).forEach(function (im) { im.classList.remove('is-perto'); im.style.transformOrigin = ''; });
      trilho.classList.remove('is-zoom');
    }
    function mira(im, e) {
      var r = im.getBoundingClientRect();
      im.style.transformOrigin = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)).toFixed(1) + '% ' +
        Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)).toFixed(1) + '%';
    }
    trilho.addEventListener('pointerdown', function (e) { tipo = e.pointerType; }, true);
    trilho.addEventListener('click', function (e) {
      if (tipo !== 'mouse' || trilho._arrastou) return;
      var im = atualImg(); if (!im) return;
      if (im.classList.contains('is-perto')) { afasta(); return; }
      mira(im, e); im.classList.add('is-perto'); trilho.classList.add('is-zoom');
    });
    trilho.addEventListener('pointermove', function (e) { var im = $('img.is-perto', trilho); if (im && e.pointerType === 'mouse') mira(im, e); });
    car.addEventListener('car:muda', afasta);
    function dist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
    function meio(t) { return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 }; }
    trilho.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 2) return;
      var im = atualImg(); if (!im) return;
      e.preventDefault();
      var r = im.getBoundingClientRect(), m = meio(e.touches);
      pin = { im: im, d: dist(e.touches), m: m };
      im.style.transition = 'none';
      im.style.transformOrigin = ((m.x - r.left) / r.width * 100).toFixed(1) + '% ' + ((m.y - r.top) / r.height * 100).toFixed(1) + '%';
    }, { passive: false });
    trilho.addEventListener('touchmove', function (e) {
      if (!pin || e.touches.length !== 2) return;
      e.preventDefault();
      var s = Math.max(1, Math.min(4, dist(e.touches) / pin.d)), m = meio(e.touches);
      pin.im.style.transform = 'translate(' + (m.x - pin.m.x).toFixed(1) + 'px,' + (m.y - pin.m.y).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
    }, { passive: false });
    function solta(e) {
      if (!pin || e.touches.length >= 2) return;
      var im = pin.im; pin = null;
      im.style.transition = reduceMotion ? 'none' : 'transform 0.25s ease';
      im.style.transform = '';
    }
    trilho.addEventListener('touchend', solta);
    trilho.addEventListener('touchcancel', solta);
  }
  /** hist: 'novo' = cria uma entrada no histórico (o "voltar" fecha); 'ja' = a entrada já existe; vazio = link direto. */
  function abreVisor(id, hist) {
    visorLista = (DATA.trabalhos || []).filter(ehTatuagem);
    var i = -1;
    for (var k = 0; k < visorLista.length; k++) if (visorLista[k].id === id) { i = k; break; }
    if (i < 0) return false;
    if (!visor) montaVisor();
    if (visor.hidden) {
      visorFoco = document.activeElement;
      visor.hidden = false; lock(true);
      visorHist = !!hist;
      if (hist === 'novo') history.pushState({ tv: id }, '', '#tatuagem=' + encodeURIComponent(id));
    }
    mostraTattoo(i);
    return true;
  }
  /* Foto grande: abre por cima do visor. Clicar (ou tocar) na foto aproxima 2,2x e o mouse/dedo passeia por ela;
     clicar de novo afasta. Fecha no X, no Esc ou clicando fora da foto. */
  var zoomCamada = null;
  function abreZoom(src, alt) {
    if (!zoomCamada) {
      zoomCamada = document.createElement('div');
      zoomCamada.className = 'tv-zoom'; zoomCamada.hidden = true;
      zoomCamada.innerHTML = '<button type="button" class="tv-zoom__fechar" aria-label="' + esc(t('Fechar')) + '">' + X_SVG + '</button>' +
        '<img class="tv-zoom__img" alt="" draggable="false" />';
      visor.appendChild(zoomCamada);
      var zi = $('.tv-zoom__img', zoomCamada);
      var mira = function (e) {
        var x = (e.clientX - zi.offsetLeft) / zi.offsetWidth * 100, y = (e.clientY - zi.offsetTop) / zi.offsetHeight * 100;
        zi.style.transformOrigin = Math.max(0, Math.min(100, x)).toFixed(1) + '% ' + Math.max(0, Math.min(100, y)).toFixed(1) + '%';
      };
      zoomCamada.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target !== zi) { fechaZoom(); return; }
        mira(e); zi.classList.toggle('is-perto');
      });
      zoomCamada.addEventListener('pointermove', function (e) { if (zi.classList.contains('is-perto')) mira(e); });
    }
    var img = $('.tv-zoom__img', zoomCamada);
    img.classList.remove('is-perto'); img.style.transformOrigin = '';
    img.src = src; img.alt = alt || '';
    zoomCamada.hidden = false;
    $('.tv-zoom__fechar', zoomCamada).focus({ preventScroll: true });
  }
  function fechaZoom() {
    if (!zoomCamada || zoomCamada.hidden) return false;
    zoomCamada.hidden = true;
    $('.tv-post', visor).focus({ preventScroll: true });
    return true;
  }
  function fechaVisor(doHistorico) {
    if (!visor || visor.hidden) return;
    if (zoomCamada && !zoomCamada.hidden) { zoomCamada.hidden = true; if (!doHistorico) { $('.tv-post', visor).focus({ preventScroll: true }); return; } }
    if (visorHist && !doHistorico) { history.back(); return; } // o popstate fecha
    visor.hidden = true; lock(false);
    $('.tv-post', visor).innerHTML = '';
    if (!visorHist && /^#tatuagem=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    visorHist = false;
    if (visorFoco && document.contains(visorFoco)) visorFoco.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-tatuagem]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return; // Ctrl+clique abre a página numa aba nova
    if (abreVisor(a.getAttribute('data-tatuagem'), 'novo')) e.preventDefault();
  });
  window.addEventListener('popstate', function () {
    var m = /^#tatuagem=(.+)$/.exec(location.hash);
    if (m) abreVisor(decodeURIComponent(m[1]), 'ja');
    else if (visor && !visor.hidden) fechaVisor(true);
  });
  (function () { // link direto: trabalhos/#tatuagem=<id>
    var m = /^#tatuagem=(.+)$/.exec(location.hash);
    if (m) abreVisor(decodeURIComponent(m[1]), false);
  })();

  /* ---------- [04] Flash Book ---------- */
  var ESTADO = { disponivel: 'Disponível', reservado: 'Reservado', tatuado: 'Tatuado' };
  var flashes = {};
  /* Flash book em formato de livro: capa, folhas que viram pela lombada e contracapa.
     Cada página mostra uma arte inteira e o nome dela embaixo, e só isso.
     Flashes com tamanho "pequena" seguidos dividem a mesma página, até 3 por página.
     O livro abre em duas páginas (frente da folha = direita, verso = esquerda da dupla seguinte), no computador e no celular.
     Clique na metade direita para avançar e na esquerda para voltar; setas, teclado, arrastar e segurar também. */
  function flashPage(f) {
    flashes[f.id] = f;
    // a imagem só é baixada quando a folha chega perto (ver fbPerto): o livro abre rápido
    var img = f.imagem
      ? '<img data-src="' + esc(caminho(f.imagem)) + '" alt="' + esc(f.nome) + '" decoding="sync" />'
      : media('', f.id);
    // folha montada: a imagem já é a página inteira (papel e artes juntos), sem nome embaixo
    if (f.tamanho === 'pagina' && f.imagem) return '<div class="fb-full">' + img + '</div>';
    return '<figure class="fb-art">' +
        '<div class="fb-art__img">' + img + '</div>' +
        '<figcaption class="fb-art__name">' + esc(f.nome) + '</figcaption>' +
      '</figure>';
  }
  var fbook = $('#flash-grid');
  if (fbook) {
  var fbSheets = [], fbAt = 0, fbMax = 0, fbFaixa = [];
  var LUPA_SVG = '<svg class="fb-zoom-ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 13l5.5 5.5M5.5 8.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="fb-zoom-mais" d="M8.5 5.5v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  /* Na página inicial o livro só baixa as artes quando chega perto da tela (o site abre leve);
     na página dos flashes, já de cara. */
  var fbAtivo = PAGINA !== 'inicio' || !('IntersectionObserver' in window);
  /* rodada 68: no celular, na página dos flashes, o livro mostra uma página por vez, do tamanho da tela
     (a dupla inteira ficava pequena demais). Ele desliza para mostrar a página da esquerda ou a da direita. */
  var fbUma = PAGINA === 'flashes' && window.matchMedia('(max-width: 640px)').matches;
  var fbP = 0; // página à vista no modo de uma página: 0 = capa, 1 e 2 = primeira dupla, ...
  // no computador, na página dos flashes: a roda do mouse aproxima até 150%, dentro do próprio livro
  var fbLente = PAGINA === 'flashes' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* O livro aparece sempre inteiro, aberto em duas páginas, também no celular (a página cortada não parecia livro).
     Nas telas de toque dá para aproximar: dois toques, pinça ou o botão da lupa (ver "Zoom" mais abaixo). */
  function buildBook() {
    var list = DATA.flashes || [], pages = [];
    fbFaixa = [null]; // números dos flashes em cada página (a capa não tem)
    var cover = '<div class="fb-cover"><span class="fb-cover__frame"></span><p class="fb-cover__name">Marco Surreal</p><p class="fb-cover__title">Flash<br>Book</p><span class="fb-cover__hint">' + esc(t('Abrir ✦')) + '</span></div>';
    var back = '<div class="fb-cover fb-cover--back"><span class="fb-cover__frame"></span><span class="fb-cover__emblema" aria-hidden="true"></span><p class="fb-cover__name">Marco Surreal</p></div>';
    var blank = '<div class="fb-blank"></div>';
    pages.push(cover);
    for (var i = 0; i < list.length;) {
      var grupo = [list[i]];
      if (list[i].tamanho === 'pequena') {
        while (grupo.length < 3 && list[i + grupo.length] && list[i + grupo.length].tamanho === 'pequena') grupo.push(list[i + grupo.length]);
      }
      pages.push(grupo.length === 1 ? flashPage(grupo[0])
        : '<div class="fb-trio fb-trio--' + grupo.length + '">' + grupo.map(flashPage).join('') + '</div>');
      fbFaixa.push([i + 1, i + grupo.length]);
      i += grupo.length;
    }
    if (pages.length % 2 === 0) pages.push(blank);
    pages.push(back);
    var html = '', n = pages.length / 2;
    for (var sIdx = 0; sIdx < n; sIdx++) {
      var tipoFolha = sIdx === 0 ? ' fb-leaf--capa' : (sIdx === n - 1 ? ' fb-leaf--contra' : '');
      // rodada 54: o lado de dentro da capa e da contracapa é couro (fb-forro), com a página colada por cima
      var forro = sIdx === 0 ? '<div class="fb-forro fb-forro--esq" aria-hidden="true"></div>' : (sIdx === n - 1 ? '<div class="fb-forro fb-forro--dir" aria-hidden="true"></div>' : '');
      html += '<div class="fb-leaf' + tipoFolha + '" style="z-index:' + (n - sIdx) + '">' + forro +
        '<div class="fb-page fb-page--front">' + pages[2 * sIdx] + '</div>' +
        '<div class="fb-page fb-page--back">' + pages[2 * sIdx + 1] + '</div></div>';
    }
    // capa dura por baixo das folhas (a moldura do livro aberto)
    var capaDura = '<div class="fb-board fb-board--esq" aria-hidden="true"></div><div class="fb-board fb-board--dir" aria-hidden="true"></div>';
    var seta = function (id, rot, d, dupla) {
      var p = d > 0 ? 'M1 6h17M13 1l5 5-5 5' : 'M19 6H2M7 1 2 6l5 5';
      var p2 = dupla ? (d > 0 ? '<path d="M7 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/>' : '<path d="M13 1 8 6l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/>') : '';
      return '<button class="shop-arrow' + (dupla ? ' fb-pula' : '') + '" id="' + id + '" aria-label="' + rot + '"><svg class="arw" viewBox="0 0 20 12" aria-hidden="true"><path d="' + p + '" fill="none" stroke="currentColor" stroke-width="1.6"/>' + p2 + '</svg></button>';
    };
    // .fb-janela: a área do livro; com zoom, ela se estende pela tela (ver "Zoom")
    fbook.innerHTML = '<div class="fb-janela"><div class="fb-stage" tabindex="0" aria-label="' + esc(t('Flash book: use as setas para folhear')) + '"><div class="fb-book is-closed" id="fb-book">' + capaDura + html + '</div></div></div>' +
      '<div class="fb-nav">' + seta('fb-prev3', t('Voltar 3 folhas'), -1, true) + seta('fb-prev', t('Página anterior'), -1) +
      '<span class="mono-small" id="fb-label"></span>' + seta('fb-next', t('Próxima página'), 1) + seta('fb-next3', t('Avançar 3 folhas'), 1, true) +
      '<button class="shop-arrow fb-zoom-btn" type="button" id="fb-zoom" aria-pressed="false" aria-label="' + esc(t('Aproximar')) + '">' + LUPA_SVG + '</button></div>' +
      '<p class="mono-small fb-dica" id="fb-dica">' + esc(t('Dois toques ou pinça para aproximar')) + '</p>';
    fbSheets = $$('.fb-leaf', fbook);
    fbMax = fbSheets.length;
    fbAt = 0; fbP = 0;
    fbook.classList.toggle('fbook--uma', fbUma);
    fbook.classList.toggle('fbook--lente', fbLente);
    if (fbLente) $('#fb-dica').textContent = t('Role o mouse em cima do livro para aproximar');
    fbShow(true);
    // depois de segurar (várias folhas passando), soltar não vira mais uma
    var aoClicar = function (d) { return function () { if (fbook._segurou) { fbook._segurou = false; return; } fbGo(d); }; };
    $('#fb-prev').addEventListener('click', aoClicar(-1));
    $('#fb-next').addEventListener('click', aoClicar(1));
    $('#fb-prev3').addEventListener('click', aoClicar(-3));
    $('#fb-next3').addEventListener('click', aoClicar(3));
  }
  function fbShow(instant) {
    var n = fbSheets.length, book = $('#fb-book'), total = (DATA.flashes || []).length;
    // quando várias folhas viram juntas, elas saem em cascata (uma logo atrás da outra), como folhear com o dedo
    var mudam = fbSheets.filter(function (sh, i) { return (i < fbAt) !== sh.classList.contains('is-flipped'); });
    var indo = mudam.length && !mudam[0].classList.contains('is-flipped');
    if (!indo) mudam.reverse();
    // rodada 53: capa e contracapa giram mais devagar (0,95 s). Se uma delas sai primeiro, as outras folhas esperam um pouco para não passar na frente.
    var lenta = function (k) { return k === 0 || k === n - 1; };
    var espera = mudam.length > 1 && lenta(fbSheets.indexOf(mudam[0])) ? 300 : 0;
    fbSheets.forEach(function (sh, i) {
      var flip = i < fbAt;
      if (flip !== sh.classList.contains('is-flipped')) {
        var atraso = instant || reduceMotion ? 0 : mudam.indexOf(sh) * 110 + (mudam.indexOf(sh) > 0 ? espera : 0);
        sh.style.transitionDelay = atraso + 'ms';
        // a folha que está virando fica por cima das outras durante o giro (a mais recente por cima)
        sh.style.zIndex = 100 + (sh._ordem = (fbShow._seq = (fbShow._seq || 0) + 1));
        if (!instant && !reduceMotion) sh.classList.add('is-virando');
        clearTimeout(sh._t); sh._t = setTimeout(function () { sh.style.zIndex = sh.classList.contains('is-flipped') ? i + 1 : n - i; sh.style.transitionDelay = ''; sh.classList.remove('is-virando'); }, instant || reduceMotion ? 0 : (lenta(i) ? 950 : 600) + atraso);
      } else if (!sh.classList.contains('is-virando')) sh.style.zIndex = flip ? i + 1 : n - i;
      sh.classList.toggle('is-flipped', flip);
      fbPerto(sh, i >= fbAt - 4 && i <= fbAt + 3);
    });
    /* rodada 66: com o livro fechado (ou no fim), as folhas que ficam embaixo da capa (ou da contracapa) somem
       depois que ela termina de deitar. No celular, a página 1 ficava no mesmo plano da capa e piscava por cima dela. */
    clearTimeout(fbShow._cobre);
    fbSheets.forEach(function (sh) { sh.classList.remove('is-coberta'); });
    if (fbAt === 0 || fbAt === n) {
      fbShow._cobre = setTimeout(function () {
        if (fbAt !== 0 && fbAt !== n) return;
        fbSheets.forEach(function (sh, i) { if (i !== (fbAt === 0 ? 0 : n - 1)) sh.classList.add('is-coberta'); });
      }, instant || reduceMotion ? 0 : 1700);
    }
    book.classList.toggle('is-closed', fbAt === 0);
    book.classList.toggle('is-end', fbAt === n);
    if (fbUma) {
      var meio = fbAt > 0 && fbAt < n;
      book.classList.toggle('is-ver-esq', meio && fbP % 2 === 1);
      book.classList.toggle('is-ver-dir', meio && fbP % 2 === 0);
      // só deslizando (sem virar a capa ou a contracapa), o livro anda no tempo da folha
      book.style.transitionDuration = mudam.some(function (sh) { return lenta(fbSheets.indexOf(sh)); }) ? '' : '0.6s';
    }
    $('#fb-prev').disabled = $('#fb-prev3').disabled = fbAt === 0;
    $('#fb-next').disabled = $('#fb-next3').disabled = fbAt === fbMax;
    var label;
    if (fbUma && fbAt > 0 && fbAt < fbMax) {
      var fx = fbFaixa[fbP] || fbFaixa[fbP - 1];
      label = fx ? t('{a} de {b}', { a: fx[0] === fx[1] ? fx[0] : fx[0] + '–' + fx[1], b: total }) : '';
    }
    else if (fbAt === 0) label = t('Capa');
    else if (fbAt === fbMax) label = t('Contracapa');
    else {
      // páginas da dupla aberta: 2·fbAt − 1 (esquerda) e 2·fbAt (direita)
      var esq = fbFaixa[2 * fbAt - 1], dir = fbFaixa[2 * fbAt] || esq;
      var a = esq[0], b = dir[1];
      label = t('{a} de {b}', { a: a === b ? a : a + '–' + b, b: total });
    }
    $('#fb-label').textContent = label;
  }
  /* Só as folhas perto da dupla aberta são desenhadas (as outras ficam escondidas embaixo das pilhas),
     e as artes delas são baixadas aos poucos, as próximas antes de você chegar nelas. */
  function fbPerto(sh, perto) {
    sh.classList.toggle('is-longe', !perto);
    if (!perto || !fbAtivo) return;
    $$('img[data-src]', sh).forEach(fbBaixa);
  }
  function fbBaixa(im) {
    im.src = im.getAttribute('data-src'); im.removeAttribute('data-src');
    // rodada 68: decodifica já (antes de a folha aparecer), para a arte não surgir atrasada no meio da virada
    if (im.decode) im.decode().catch(function () {});
  }
  /* Em segundo plano, baixa as próximas folhas (até 8 à frente da dupla aberta), uma por vez,
     para dar para folhear rápido sem esperar imagem aparecer e sem gastar dados com o livro todo de uma vez. */
  var fbBaixando = false;
  function fbFila() {
    if (fbBaixando || !fbAtivo) return;
    var im = null;
    for (var k = 0; k < fbSheets.length && k <= fbAt + 8 && !im; k++) im = $('img[data-src]', fbSheets[k]);
    if (!im) return;
    fbBaixando = true;
    fbBaixa(im);
    var seg = function () { fbBaixando = false; setTimeout(fbFila, 60); };
    if (im.complete) seg(); else { im.addEventListener('load', seg, { once: true }); im.addEventListener('error', seg, { once: true }); }
  }
  function fbGo(d) {
    var t;
    if (fbUma) {
      // uma página por vez: avança página a página (as setas duplas pulam 3 folhas = 6 páginas)
      var p2 = Math.max(0, Math.min(2 * fbMax - 1, fbP + (Math.abs(d) > 1 ? 2 * d : d)));
      if (p2 === fbP) return;
      fbP = p2; t = p2 === 0 ? 0 : (p2 % 2 ? (p2 + 1) / 2 : p2 / 2);
    } else {
      t = Math.max(0, Math.min(fbMax, fbAt + d));
      if (t === fbAt) return;
    }
    if (Z.s > 1.01 && !Z.lente) { Z = { s: 1, x: 0, y: 0 }; zAplica(true); } // virar a folha volta o zoom (a lupa do mouse continua)
    fbAtivo = true; fbAt = t; fbShow(); fbFila();
  }
  /* Para que lado vai o clique: decide pela posição do clique, não pela folha embaixo do dedo.
     Assim, clicar várias vezes rápido (até durante a animação) sempre continua virando para o mesmo lado,
     em vez de pegar a folha que ainda está no ar e desfazer a virada. */
  function fbLado(x) {
    if (fbAt === 0) return 1;
    if (fbAt === fbMax) return -1;
    var b = zBase();
    return x < b.l + b.w / 2 ? -1 : 1;
  }
  var Z = { s: 1, x: 0, y: 0 };
  buildBook();
  if (document.readyState === 'complete') setTimeout(fbFila, 600);
  else window.addEventListener('load', function () { setTimeout(fbFila, 600); }, { once: true });
  if (!fbAtivo) {
    var fbIO = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      fbIO.disconnect(); fbAtivo = true; fbShow(true);
    }, { rootMargin: '600px 0px' });
    fbIO.observe(fbook);
  }
  // Vindo da página inicial (?abrir=1): o livro já abre sozinho na primeira dupla
  if (new URLSearchParams(window.location.search).get('abrir')) {
    var fbPrimeiras = $$('img', fbSheets[0]).concat($$('img', fbSheets[1] || fbook));
    var fbAbriu = false, fbAbre = function () { if (fbAbriu) return; fbAbriu = true; setTimeout(function () { fbGo(1); }, reduceMotion ? 0 : 350); };
    Promise.all(fbPrimeiras.map(function (im) {
      if (im.getAttribute('data-src')) fbBaixa(im);
      return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
    })).then(fbAbre);
    setTimeout(fbAbre, 2500); // internet lenta: abre assim mesmo
  }
  // o toque no livro é tratado no "Zoom" (espera um instante para ver se é um toque duplo)
  var fbTipo = 'mouse';
  fbook.addEventListener('pointerdown', function (e) { fbTipo = e.pointerType; }, true);
  fbook.addEventListener('click', function (e) {
    if (fbook._swiped) { fbook._swiped = false; return; }
    if (fbook._segurou) { fbook._segurou = false; return; }
    if (e.target.closest('[data-flash], .fb-nav, .btn')) return;
    if (!e.target.closest('.fb-stage') || fbTipo === 'touch') return;
    fbGo(fbLado(e.clientX));
  });
  // dois cliques rápidos não selecionam nada nem dão zoom
  fbook.addEventListener('dblclick', function (e) { if (e.target.closest('.fb-stage')) e.preventDefault(); });
  fbook.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { fbGo(1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { fbGo(-1); e.preventDefault(); }
  });
  /* Segurar o clique numa página ou o dedo numa seta: as folhas vão passando uma atrás da outra até soltar. */
  var fbX = null, fbSegura = null;
  function fbSolta() { clearTimeout(fbSegura); fbSegura = null; }
  fbook.addEventListener('pointerdown', function (e) {
    fbX = e.clientX;
    fbook._segurou = false;
    var d = 0, bt = e.target.closest('.fb-nav button:not(.fb-zoom-btn)');
    if (bt) d = /prev/.test(bt.id) ? -1 : 1;
    else if (e.target.closest('.fb-stage') && e.pointerType !== 'touch') d = fbLado(e.clientX);
    if (!d) return;
    fbSolta();
    fbSegura = setTimeout(function repete() {
      fbook._segurou = true;
      fbGo(d);
      if ((d > 0 && fbAt < fbMax) || (d < 0 && fbAt > 0)) fbSegura = setTimeout(repete, 150); else fbSolta();
    }, 350);
  });
  fbook.addEventListener('pointermove', function (e) { if (fbSegura && fbX != null && Math.abs(e.clientX - fbX) > 12) fbSolta(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { fbook.addEventListener(ev, fbSolta); });
  fbook.addEventListener('contextmenu', function (e) { if (fbook._segurou) e.preventDefault(); }); // segurar o dedo no celular não abre o menu
  // mouse: arrastar curto vira 1 folha, arrasto longo vira 3 de uma vez (no toque, ver "Zoom")
  fbook.addEventListener('pointerup', function (e) {
    if (e.pointerType !== 'touch' && fbX != null && !fbook._segurou && Math.abs(e.clientX - fbX) > 50) {
      fbook._swiped = true;
      var passo = Math.abs(e.clientX - fbX) > Math.min(260, window.innerWidth * 0.45) ? 3 : 1;
      fbGo(e.clientX < fbX ? passo : -passo);
    }
    fbX = null;
  });

  /* ---------- Zoom (telas de toque) ----------
     Com zoom, o livro pode crescer na tela inteira abaixo do topo do site (pedido do Marco: até o topo e até o pé da tela),
     sem abrir outra tela: a área do zoom (.fb-janela.is-zoom) é recortada nesse retângulo, com o fundo verde por trás.
     Dois toques numa página: a página ocupa a largura da tela (ou afasta, se já está perto); pinça aproxima e afasta;
     com zoom, um dedo arrasta. Sem zoom: um toque vira a folha para o lado tocado e deslizar vira uma folha.
     O botão da lupa faz o mesmo que os dois toques, na página da esquerda. */
  function zJanela() { return $('.fb-janela', fbook); }
  function zStage() { return $('.fb-stage', fbook); }
  var zNav = $('.navbar');
  // a área do zoom: da base do topo do site até o pé da tela, de ponta a ponta
  function zArea() {
    if (Z.lente) { var jr = zJanela().getBoundingClientRect(); return { left: jr.left, top: jr.top, right: jr.right, bottom: jr.bottom, width: jr.width, height: jr.height }; }
    var topo = zNav ? Math.max(0, zNav.getBoundingClientRect().bottom) : 0, w = document.documentElement.clientWidth;
    return { left: 0, top: topo, right: w, bottom: window.innerHeight, width: w, height: window.innerHeight - topo };
  }
  // medida do livro sem o zoom (o zoom cresce a partir do canto de cima, à esquerda)
  // (medida pela posição do livro dentro da .fb-janela, que não muda com o zoom nem no meio da animação)
  function zBase() {
    var j = zJanela(), st = zStage(), jr = j.getBoundingClientRect();
    return { l: jr.left + j.clientLeft + st.offsetLeft, t: jr.top + j.clientTop + st.offsetTop, w: st.offsetWidth, h: st.offsetHeight };
  }
  function zLimita() {
    var b = zBase(), R = zArea(), W = b.w * Z.s, H = b.h * Z.s;
    Z.x = W <= R.width ? R.left + (R.width - W) / 2 - b.l : Math.min(R.left - b.l, Math.max(R.right - W - b.l, Z.x));
    Z.y = H <= R.height ? R.top + (R.height - H) / 2 - b.t : Math.min(R.top - b.t, Math.max(R.bottom - H - b.t, Z.y));
  }
  function zEm(px, py, s2) {
    var b = zBase(), cx = (px - b.l - Z.x) / Z.s, cy = (py - b.t - Z.y) / Z.s;
    Z.s = s2; Z.x = px - b.l - cx * s2; Z.y = py - b.t - cy * s2; zLimita();
  }
  // a página tocada (x na tela) fica com a largura da tela, no meio da área
  function zPagina(px) {
    var b = zBase(), R = zArea(), book = $('#fb-book');
    var s = Math.min(3.5, fbUma ? 2.2 : R.width / (b.w / 2));
    var meio = book.classList.contains('is-closed') || book.classList.contains('is-end') ? b.w / 2
      : ((px - b.l - Z.x) / Z.s < b.w / 2 ? b.w / 4 : 3 * b.w / 4);
    Z.s = s; Z.x = R.left + R.width / 2 - b.l - meio * s; Z.y = R.top + R.height / 2 - b.t - (b.h / 2) * s; zLimita();
  }
  var zSai = null, zFundo = null, zSecao = fbook.closest('section');
  // com zoom, as setas e a dica ficam presas no pé da tela, por cima do livro (sem mudar o lugar delas na página)
  function zPrende(perto) {
    var nav = $('.fb-nav', fbook), dica = $('#fb-dica'), dy = 0;
    nav.style.transform = dica.style.transform = '';
    if (perto) {
      var fim = (dica.offsetHeight ? dica : nav).getBoundingClientRect().bottom;
      dy = Math.round(window.innerHeight - 12 - fim);
      nav.style.transform = dica.style.transform = 'translateY(' + dy + 'px)';
    }
  }
  function zAplica(anim) {
    var st = zStage(), j = zJanela(), perto = Z.s > 1.01;
    if (!st) return;
    st.style.transition = anim && !reduceMotion ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    st.style.transform = perto ? 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')' : '';
    clearTimeout(zSai);
    if (perto) {
      // recorte = a área do zoom, medida a partir da caixa do livro (valor negativo = passa da caixa)
      var R = zArea(), jr = j.getBoundingClientRect();
      var ins = [R.top - jr.top, jr.right - R.right, jr.bottom - R.bottom, R.left - jr.left].map(function (v) { return Math.round(v) + 'px'; });
      j.style.clipPath = 'inset(' + ins.join(' ') + ')';
      if (!zFundo) { zFundo = document.createElement('div'); zFundo.className = 'fb-zoom-fundo'; zFundo.setAttribute('aria-hidden', 'true'); j.insertBefore(zFundo, st); }
      zFundo.style.top = ins[0]; zFundo.style.right = ins[1]; zFundo.style.bottom = ins[2]; zFundo.style.left = ins[3];
      j.classList.add('is-zoom'); fbook.classList.add('is-zoom');
      if (zSecao) zSecao.classList.add('fb-zoom-sobe'); // a seção do livro fica por cima das faixas e do rodapé
    } else {
      // afastando: o recorte sai depois que o livro volta ao tamanho
      var sai = function () {
        if (Z.s > 1.01) return;
        j.classList.remove('is-zoom'); fbook.classList.remove('is-zoom'); j.style.clipPath = '';
        if (zSecao) zSecao.classList.remove('fb-zoom-sobe');
        zPrende(false);
      };
      if (anim && !reduceMotion) zSai = setTimeout(sai, 320); else sai();
    }
    var bt = $('#fb-zoom');
    bt.classList.toggle('is-on', perto);
    bt.setAttribute('aria-pressed', String(perto));
    bt.setAttribute('aria-label', t(perto ? 'Afastar' : 'Aproximar'));
    if (fbLente) return; // computador: a dica da roda do mouse fica, e as setas não saem do lugar
    $('#fb-dica').textContent = t(perto ? 'Arraste para ver; dois toques para afastar' : 'Dois toques ou pinça para aproximar');
    if (perto) zPrende(true);
  }
  function zZera(anim) { Z = { s: 1, x: 0, y: 0 }; zAplica(anim); }
  var zPts = {}, zG = null, zAnt = 0, zTx = 0, zTy = 0, zTap = null, zQuadro = 0;
  // durante o gesto, no máximo uma atualização por quadro da tela
  function zAgenda() { if (!zQuadro) zQuadro = requestAnimationFrame(function () { zQuadro = 0; zLimita(); zAplica(false); }); }
  function zLista() { return Object.keys(zPts).map(function (k) { return zPts[k]; }); }
  function zMeio(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  function zDist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
  function zPinca() {
    var p = zLista(), m = zMeio(p[0], p[1]), b = zBase();
    zG = { tipo: 'pinca', d0: zDist(p[0], p[1]), s0: Z.s, cx: (m.x - b.l - Z.x) / Z.s, cy: (m.y - b.t - Z.y) / Z.s, b: b };
  }
  function zUm(p, depoisPinca) { zG = { tipo: 'um', x0: p.x, y0: p.y, zx: Z.x, zy: Z.y, s: Z.s, longe: !!depoisPinca }; }
  fbook.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch' || !e.target.closest('.fb-janela')) return;
    zPts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = zLista().length;
    if (n === 2) { clearTimeout(zTap); zPinca(); } else if (n === 1) zUm(zPts[e.pointerId]);
  });
  fbook.addEventListener('pointermove', function (e) {
    if (!zPts[e.pointerId]) return;
    zPts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var p = zLista();
    if (zG && zG.tipo === 'pinca' && p.length >= 2) {
      var m = zMeio(p[0], p[1]), b = zG.b, s2 = Math.min(3.5, Math.max(1, zG.s0 * zDist(p[0], p[1]) / zG.d0));
      Z.s = s2; Z.x = m.x - b.l - zG.cx * s2; Z.y = m.y - b.t - zG.cy * s2; zAgenda();
    } else if (zG && zG.tipo === 'um') {
      var dx = e.clientX - zG.x0, dy = e.clientY - zG.y0;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) zG.longe = true;
      if (Z.s > 1.01) { Z.x = zG.zx + dx; Z.y = zG.zy + dy; zAgenda(); }
    }
  });
  function zSolta(e, cancelou) {
    if (!zPts[e.pointerId]) return;
    delete zPts[e.pointerId];
    var resto = zLista();
    if (zG && zG.tipo === 'pinca') {
      if (Z.s < 1.08) zZera(true);
      if (resto.length === 1) zUm(resto[0], true); else zG = null;
      return;
    }
    if (!zG || resto.length || cancelou) { zG = null; return; }
    var dx = e.clientX - zG.x0, dy = e.clientY - zG.y0, era = zG; zG = null;
    if (era.s <= 1.01 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { // deslizar sem zoom: vira a folha
      clearTimeout(zTap);
      fbGo(dx < 0 ? 1 : -1);
      return;
    }
    if (era.longe) return;
    var agora = Date.now(), x = e.clientX, y = e.clientY;
    if (agora - zAnt < 300 && Math.abs(x - zTx) < 30 && Math.abs(y - zTy) < 30) { // dois toques
      zAnt = 0; clearTimeout(zTap);
      if (Z.s > 1.01) zZera(true); else { zPagina(x); zAplica(true); }
      return;
    }
    zAnt = agora; zTx = x; zTy = y;
    clearTimeout(zTap);
    // um toque só (sem zoom): vira a folha, depois de esperar um instante para ver se vem o segundo toque
    if (Z.s <= 1.01) zTap = setTimeout(function () { fbGo(fbLado(x)); }, 280);
  }
  fbook.addEventListener('pointerup', function (e) { zSolta(e, false); });
  fbook.addEventListener('pointercancel', function (e) { zSolta(e, true); });
  // com zoom ou com dois dedos, o dedo mexe no livro, não rola a página nem dá o zoom do navegador
  fbook.addEventListener('touchmove', function (e) {
    if (e.target.closest('.fb-janela') && (e.touches.length > 1 || Z.s > 1.01)) e.preventDefault();
  }, { passive: false });
  fbook.addEventListener('click', function (e) {
    if (!e.target.closest('#fb-zoom')) return;
    if (Z.s > 1.01) zZera(true);
    else { var b = zBase(); zPagina(b.l + b.w * 0.25); zAplica(true); }
  });
  // a tela mudou de tamanho (barra do navegador, girou) ou a página rolou: o zoom se ajusta à área nova
  function zAjusta() { if (Z.s > 1.01) { zLimita(); zAplica(false); } }
  window.addEventListener('resize', zAjusta);
  window.addEventListener('scroll', zAjusta, { passive: true });
  /* rodada 68: lupa do computador (só na página dos flashes). Rolar para cima em cima do livro aproxima até 200%,
     rolar para baixo afasta; o livro aumentado fica dentro do espaço dele e acompanha o mouse.
     Sem zoom, rolar para baixo rola a página normalmente; no máximo, rolar para cima também. */
  if (fbLente) {
    var zSegue = function (px, py) {
      var b = zBase();
      Z.x = -Math.min(1, Math.max(0, (px - b.l) / b.w)) * b.w * (Z.s - 1);
      Z.y = -Math.min(1, Math.max(0, (py - b.t) / b.h)) * b.h * (Z.s - 1);
    };
    fbook.addEventListener('wheel', function (e) {
      if (!e.target.closest('.fb-janela') || e.ctrlKey || (Z.s > 1.01 && !Z.lente)) return;
      var s2 = Math.min(2, Math.max(1, Z.s * Math.exp(-e.deltaY * 0.0022))); // rodada 69: até 200%
      if (s2 < 1.03) s2 = 1;
      if (Math.abs(s2 - Z.s) < 0.001) return;
      e.preventDefault();
      if (s2 === 1) { zZera(true); return; }
      Z.s = s2; Z.lente = true; zSegue(e.clientX, e.clientY); zLimita(); zAplica(true);
    }, { passive: false });
    fbook.addEventListener('mousemove', function (e) {
      if (!Z.lente || Z.s <= 1.01) return;
      zSegue(e.clientX, e.clientY); zAgenda();
    });
    zJanela().addEventListener('mouseleave', function () { if (Z.lente) zZera(true); });
  }
  }

  /* ---------- [05] Contato ---------- */
  var form = $('#contact-form');
  if (form) {
  var fMsg = $('#f-mensagem'), fFlash = $('#f-flash');
  // a mensagem vai para este e-mail pelo formsubmit.co (depois de ativado, dá para trocar pelo código que ele manda)
  var destino = CFG.formulario || CFG.email;
  if (!destino) { $('#contact-submit').disabled = true; $('#contact-hint').textContent = t('Envio ainda não configurado.'); }

  /** Preenche o formulário a partir de um flash (?flash=F01 vindo de outra página). */
  function prefillFlash(id, scroll) {
    var f = (DATA.flashes || []).filter(function (x) { return x.id === id; })[0];
    if (!f) return;
    fFlash.value = f.id;
    var line = t('Tenho interesse no flash {id} ({nome}).', { id: f.id, nome: f.nome });
    if (fMsg.value.indexOf(f.id) === -1) fMsg.value = fMsg.value.trim() ? line + '\n' + fMsg.value : line;
    if (scroll) {
      $('#contato').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      setTimeout(function () { $('#f-nome').focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
    }
  }
  if (fbook) fbook.addEventListener('click', function (e) {
    var b = e.target.closest('[data-flash]');
    if (b) prefillFlash(b.getAttribute('data-flash'), true);
  });
  (function fromURL() {
    var q = new URLSearchParams(window.location.search);
    if (q.get('flash')) prefillFlash(q.get('flash'), false);
  })();

  var RULES = {
    nome: function (v) { return v ? '' : t('Informe seu nome.'); },
    contato: function (v) {
      if (!v) return t('Informe seu e-mail ou WhatsApp.');
      if (v.indexOf('@') !== -1) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : t('Confira o e-mail.');
      return v.replace(/\D/g, '').length >= 10 ? '' : t('Confira o número (com DDD).');
    },
    mensagem: function (v) { return v ? '' : t('Escreva sua mensagem.'); }
  };
  function validate(name) {
    var input = form.elements[name], msg = RULES[name](input.value.trim());
    var field = input.closest('.field');
    field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', String(!!msg));
    $('#e-' + name).textContent = msg;
    if (msg) input.setAttribute('aria-describedby', 'e-' + name); else input.removeAttribute('aria-describedby');
    return !msg;
  }
  Object.keys(RULES).forEach(function (n) {
    form.elements[n].addEventListener('blur', function () { if (this.value.trim()) validate(n); });
    form.elements[n].addEventListener('input', function () { if (this.closest('.field').classList.contains('has-error')) validate(n); });
  });

  var status = $('#form-status'), btn = $('#contact-submit');
  // o aviso de erro some quando a pessoa volta a digitar
  form.addEventListener('input', function () { if (status.classList.contains('err')) { status.className = 'form-status'; status.textContent = ''; } });
  function falha() {
    status.className = 'form-status err';
    status.innerHTML = esc(t('Não foi possível enviar agora. Tente de novo ou escreva direto para')) + ' <a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + '</a>.';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(RULES).filter(function (n) { return !validate(n); });
    if (bad.length) {
      status.className = 'form-status err';
      status.textContent = t('Revise os campos destacados.');
      form.elements[bad[0]].focus();
      return;
    }
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (d._honey) return; // robô: não envia
    var ehEmail = d.contato.indexOf('@') !== -1;
    // O que chega no e-mail. Se a pessoa deixou e-mail, ele vira o endereço de resposta.
    var corpo = {
      _subject: 'Site' + (LINGUA === 'pt' ? '' : ' (' + LINGUA.toUpperCase() + ')') + ' · Contato' + (d.flash ? ' · Flash ' + d.flash : '') + ' · ' + d.nome,
      _template: 'table', _captcha: 'false',
      'Nome': d.nome, email: ehEmail ? d.contato : '', 'WhatsApp': ehEmail ? '' : d.contato,
      'Flash': d.flash, 'Mensagem': d.mensagem
    };
    Object.keys(corpo).forEach(function (k) { if (!corpo[k]) delete corpo[k]; });
    btn.disabled = true; btn.textContent = t('Enviando…');
    status.className = 'form-status'; status.textContent = '';
    fetch('https://formsubmit.co/ajax/' + encodeURIComponent(destino), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(corpo)
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (String(res.success) !== 'true') throw new Error(res.message || 'erro');
      status.className = 'form-status ok';
      status.textContent = t('Mensagem enviada! Logo eu respondo.');
      form.reset();
    }).catch(falha).then(function () { btn.disabled = false; btn.textContent = t('Enviar mensagem'); });
  });
  }

  /* ---------- Sacola ---------- */
  // Cada linha da sacola tem uma chave: o id do produto, ou "id|variante" quando o produto tem tamanhos (YouDraw).
  function cartLine(key) {
    var parts = String(key).split('|'), p = products[parts[0]];
    if (!p || !canBuy(p)) return null;
    var s = null;
    if (temTamanhos(p)) {
      s = p.tamanhos.filter(function (x, i) { return String(x.variante != null ? x.variante : i) === parts[1]; })[0];
      if (!s || s.preco == null) return null;
    } else if (parts.length > 1) return null;
    var prod = s && (s.produto || p.youdraw);
    var sub = s ? (s.formato ? s.formato + ' · ' : '') + (s.cor ? t('moldura {cor}', { cor: s.cor.toLowerCase() }) + ' · ' : '') + s.tamanho : '';
    return {
      p: p, preco: s ? s.preco : p.preco,
      nome: p.nome + (sub ? ' · ' + sub : ''),
      titulo: p.nome, sub: sub,
      foto: (p.imagens || [])[s && s.foto != null ? s.foto : 0] || (p.imagens || [])[0] || '',
      max: p.youdraw ? 20 : p.estoque, // a YouDraw aceita até 20 unidades de cada item
      youdraw: prod && s.variante != null ? { produto: prod, variante: s.variante } : null
    };
  }
  var cart = loadCart();
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY)) || {};
      var clean = {};
      Object.keys(raw).forEach(function (key) {
        var l = cartLine(key);
        if (l) clean[key] = Math.min(l.max, Math.max(1, parseInt(raw[key], 10) || 1));
      });
      return clean;
    } catch (err) { return {}; }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) { /* modo privado */ }
  }

  var drawer = $('#cart-drawer');
  var drawerBackdrop = $('#drawer-backdrop');
  var bagBtn = $('#bag-toggle');
  $('#drawer-note').hidden = window.Commerce && window.Commerce.connected;

  var umPorVez = false;
  function renderCart(bump) {
    var ids = Object.keys(cart);
    var list = $('#cart-list');
    var total = 0, count = 0;
    if (!ids.length) {
      list.innerHTML = '<li class="cart-empty">' + t('A sacola está vazia.') + '</li>';
    } else {
      // rodada 101: foto da opção escolhida, nome da obra, formato/moldura/tamanho, preço, quantidade e remover.
      // Enquanto o checkout da YouDraw aceita um item por vez (umPorVez), cada linha ganha o botão "Pagar este item".
      list.innerHTML = ids.map(function (id) {
        var l = cartLine(id), q = cart[id];
        total += l.preco * q; count += q;
        return '' +
          '<li class="cart-item' + (l.foto ? ' cart-item--foto' : '') + '">' +
            (l.foto ? '<div class="cart-foto">' + media(l.foto, '') + '</div>' : '') +
            '<div class="cart-info"><h4>' + esc(l.titulo) + '</h4>' + (l.sub ? '<p class="cart-sub">' + esc(l.sub) + '</p>' : '') +
              '<p class="cart-preco">' + brl.format(l.preco * q) + (q > 1 ? ' <span>(' + q + ' × ' + brl.format(l.preco) + ')</span>' : '') + (l.max === 1 ? ' · ' + esc(t('peça única')) : '') + '</p>' +
              '<div class="cart-acoes">' +
                '<div class="qty">' +
                  '<button data-dec="' + esc(id) + '" aria-label="' + esc(t('Diminuir quantidade de {nome}', { nome: l.nome })) + '">−</button>' +
                  '<span aria-live="polite">' + q + '</span>' +
                  '<button data-inc="' + esc(id) + '" aria-label="' + esc(t('Aumentar quantidade de {nome}', { nome: l.nome })) + '"' + (q >= l.max ? ' disabled' : '') + '>+</button>' +
                '</div>' +
                '<button class="cart-remove" data-del="' + esc(id) + '">' + esc(t('Remover')) + '</button>' +
              '</div>' +
              (umPorVez && l.youdraw && window.Commerce ? '<a class="btn btn--small cart-pagar" href="' + esc(window.Commerce.linkDireto(l)) + '">' + esc(t('Pagar este item')) + '</a>' : '') +
            '</div>' +
          '</li>';
      }).join('');
    }
    // o frete é calculado no checkout, com o CEP de quem compra
    $('#cart-total').textContent = brl.format(total);
    var nota = $('#cart-frete');
    if (!nota) {
      // rodada 103: e-mail de quem compra, para a YouDraw montar o carrinho com todos os itens e um frete só
      $('.cart-total').insertAdjacentHTML('afterend', '<p class="cart-frete mono-small" id="cart-frete"></p>' +
        '<label class="cart-email" id="cart-email-box" hidden><span>' + esc(t('Seu e-mail')) + '</span>' +
        '<input type="email" id="cart-email" autocomplete="email" inputmode="email" placeholder="' + esc(t('voce@email.com')) + '"></label>');
      nota = $('#cart-frete');
      try { $('#cart-email').value = localStorage.getItem(CART_KEY + ':email') || ''; } catch (err) { /* modo privado */ }
    }
    var temYD = ids.some(function (id) { return cartLine(id).youdraw; });
    nota.textContent = temYD ? t('Frete calculado no pagamento, com o seu CEP.') : '';
    $('#cart-email-box').hidden = !temYD;
    $('#bag-count').textContent = count;
    $('#checkout').disabled = !ids.length;
    if (bump) { bagBtn.classList.remove('bump'); void bagBtn.offsetWidth; bagBtn.classList.add('bump'); }
    saveCart();
  }
  function addToCart(id, variante) {
    var key = variante != null && variante !== '' ? id + '|' + variante : id;
    var l = cartLine(key);
    if (!l) return;
    cart[key] = Math.min(l.max, (cart[key] || 0) + 1);
    $('#cart-status').textContent = '';
    renderCart(true);
    closeModal();
    setDrawer(true);
  }

  // Botões de produto podem estar na loja ou dentro do modal
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) addToCart(add.getAttribute('data-add'), add.getAttribute('data-var'));
  });

  $('#cart-list').addEventListener('click', function (e) {
    var inc = e.target.closest('[data-inc]');
    var dec = e.target.closest('[data-dec]');
    var del = e.target.closest('[data-del]');
    if (del) {
      delete cart[del.getAttribute('data-del')];
    } else if (inc) {
      var id = inc.getAttribute('data-inc');
      cart[id] = Math.min(cartLine(id).max, cart[id] + 1);
    } else if (dec) {
      var d = dec.getAttribute('data-dec');
      cart[d] -= 1;
      if (cart[d] <= 0) delete cart[d];
    } else return;
    $('#cart-status').textContent = '';
    renderCart(true);
  });

  function setDrawer(open) {
    if (open === drawer.classList.contains('is-open')) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawerBackdrop.hidden = !open;
    lock(open);
    if (open) $('#drawer-close').focus(); else bagBtn.focus();
  }
  bagBtn.addEventListener('click', function () { setDrawer(true); });
  $('#drawer-close').addEventListener('click', function () { setDrawer(false); });
  drawerBackdrop.addEventListener('click', function () { setDrawer(false); });

  $('#checkout').addEventListener('click', function () {
    var st = $('#cart-status');
    var items = Object.keys(cart).map(function (key) {
      var l = cartLine(key);
      return { id: l.p.id, nome: l.nome, preco: l.preco, quantidade: cart[key], youdraw: l.youdraw };
    });
    var btn = $('#checkout');
    var campo = $('#cart-email'), email = campo ? campo.value.trim() : '';
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    var soYD = items.every(function (i) { return i.youdraw; });
    // vários itens: o e-mail é o que deixa a YouDraw juntar tudo num pagamento só
    if (soYD && items.length > 1 && !emailOk) {
      st.className = 'form-status err';
      st.textContent = t('Coloque seu e-mail para pagar tudo junto, com um frete só.');
      if (campo) campo.focus();
      return;
    }
    if (emailOk) { try { localStorage.setItem(CART_KEY + ':email', email); } catch (err) { /* modo privado */ } }
    btn.disabled = true;
    st.className = 'form-status'; st.textContent = t('Indo para o pagamento…');
    // um item com 2 ou mais unidades e sem e-mail: o link direto abre com 1, e o comprador ajusta no + de lá
    var espera = 0;
    if (items.length === 1 && items[0].quantidade > 1 && !emailOk) {
      st.textContent = t('No pagamento, ajuste a quantidade para {n} no botão +.', { n: items[0].quantidade });
      espera = 2200;
    }
    new Promise(function (ok) { setTimeout(ok, espera); }).then(function () { return window.Commerce.checkout(items, emailOk ? { email: email } : null); }).catch(function (e) {
      // nenhum pedido é criado e a sacola fica como está
      btn.disabled = false;
      st.className = 'form-status err';
      var motivo = e && e.motivo;
      if (motivo === 'fora-da-youdraw') {
        // cerâmica e peças originais: venda direta com o Marco, pelo WhatsApp, com a lista da sacola na mensagem
        var lista = items.map(function (i) { return i.quantidade + '× ' + i.nome; }).join(', ');
        st.innerHTML = esc(t('Cerâmicas e peças originais são vendidas direto comigo.')) +
          (CFG.whatsapp ? ' <a href="' + esc(waLink(t('Oi, Marco! Quero comprar: {itens}.', { itens: lista }))) + '" target="_blank" rel="noopener">' + esc(t('Chamar no WhatsApp')) + '</a>' : '');
      } else if (motivo === 'um-por-vez') {
        // em vez de travar, cada item ganha o próprio botão de pagamento
        umPorVez = true;
        renderCart(false);
        st.className = 'form-status';
        st.textContent = t('Por enquanto cada item é pago separado, com o frete de cada um. Use "Pagar este item" em cada linha.');
      } else if (window.Commerce && window.Commerce.connected) {
        st.textContent = t('Não foi possível abrir o pagamento agora. Tente de novo em instantes.');
      } else {
        st.textContent = t('Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.');
      }
    });
  });

  // voltando do checkout pelo "voltar" do navegador, a sacola volta a funcionar
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    $('#checkout').disabled = !Object.keys(cart).length;
    $('#cart-status').textContent = '';
  });

  renderCart(false);

  /* ---------- Entrada dos elementos + linhas ---------- */
  $$('[data-tilt]').forEach(bindTilt);
  drifts = $$('.drift');
  $$('.portfolio-grid .card').forEach(bindCard);
  // rodada 61: além dos cards e produtos, títulos, livro, Sobre e Contato também sobem ao aparecer, no mesmo ritmo da capa
  $$('.section-intro, .section-more, .fb-intro, .fbook, .sobre-foto, .sobre-texto, .contact-grid > *').forEach(function (el) { el.setAttribute('data-reveal', ''); });
  $$('.portfolio-grid, .shop-grid').forEach(function (g) {
    var cols = Math.max(1, Math.round(g.offsetWidth / (((g.firstElementChild || g).offsetWidth) || g.offsetWidth)));
    $$('[data-reveal]', g).forEach(function (el, i) { el.style.setProperty('--rv', i % cols); });
  });
  var targets = $$('[data-reveal], .lines');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-visible'); });
  }

  /* ---------- Esc fecha camadas ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (visor && !visor.hidden) fechaVisor();
    else if (modal && !modal.hidden) closeModal();
    else if (drawer.classList.contains('is-open')) setDrawer(false);
  });

  $('#year').textContent = new Date().getFullYear();

}).catch(function (e) { console.error(e); });
