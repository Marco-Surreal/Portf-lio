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
      'Abrir ✦': 'Open ✦', 'Flash book: use as setas para folhear': 'Flash book: use the arrow keys to flip through',
      'Voltar 3 folhas': 'Back 3 pages', 'Página anterior': 'Previous page', 'Próxima página': 'Next page', 'Avançar 3 folhas': 'Forward 3 pages',
      'Capa': 'Cover', 'Contracapa': 'Back cover', '{a} de {b}': '{a} of {b}',
      'Ver de perto': 'Take a closer look', 'Flash book de perto': 'Flash book up close', 'Fechar': 'Close',
      'Clique na arte para aproximar': 'Click the art to zoom in', 'Clique para afastar': 'Click to zoom out',
      'Dois toques ou pinça para aproximar': 'Double tap or pinch to zoom in', 'Arraste para ver os detalhes': 'Drag to see the details',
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
      'Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.': "Demo: the shop isn't connected to a payment platform yet. No order was placed."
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
      'Flash book: use as setas para folhear': 'Flash book: usa las flechas del teclado para hojear',
      'Voltar 3 folhas': 'Retroceder 3 hojas', 'Próxima página': 'Página siguiente', 'Avançar 3 folhas': 'Avanzar 3 hojas',
      'Capa': 'Portada', 'Contracapa': 'Contraportada',
      'Ver de perto': 'Ver de cerca', 'Flash book de perto': 'Flash book de cerca', 'Fechar': 'Cerrar',
      'Clique na arte para aproximar': 'Haz clic en el arte para acercar', 'Clique para afastar': 'Haz clic para alejar',
      'Dois toques ou pinça para aproximar': 'Toca dos veces o pellizca para acercar', 'Arraste para ver os detalhes': 'Arrastra para ver los detalles',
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
      'Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.': 'Demostración: la tienda todavía no está conectada a una plataforma de pago. No se hizo ningún pedido.'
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
  $$('[data-text]').forEach(function (el) { el.textContent = CFG[el.getAttribute('data-text')] || ''; });
  // lista de parágrafos (ex.: bio da abertura)
  $$('[data-paras]').forEach(function (el) {
    (CFG[el.getAttribute('data-paras')] || []).forEach(function (t) { var p = document.createElement('p'); p.textContent = t; el.appendChild(p); });
  });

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
  var PROD_CAT = { camiseta: t('Camiseta'), print: 'Print', adesivo: t('Adesivo'), ceramica: t('Cerâmica'), objeto: t('Objeto') };
  var PROD_CAT_PL = { camiseta: t('Camisetas'), print: 'Prints', adesivo: t('Adesivos'), ceramica: t('Cerâmicas'), objeto: t('Objetos') };
  var DISP = { disponivel: t('Disponível'), esgotado: t('Esgotado'), 'sob-encomenda': t('Sob encomenda') };
  var products = {};
  (DATA.produtos || []).forEach(function (p) { products[p.id] = p; });

  function canBuy(p) { return p.preco != null && p.disponibilidade === 'disponivel' && p.estoque > 0; }
  function priceText(p) { return p.preco != null ? brl.format(p.preco) : t('Preço a definir'); }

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
            (canBuy(p) ? '<button class="btn btn--small" data-add="' + esc(p.id) + '" aria-label="' + esc(t('Adicionar à sacola') + ': ' + p.nome) + '">' + esc(t('+ Sacola')) + '</button>' : '') +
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
      var ppSpec = {};
      ppSpec[t('Categoria')] = PROD_CAT[pp.categoria] || pp.categoria;
      ppSpec[t('Edição')] = pp.edicao;
      ppSpec[t('Disponibilidade')] = DISP[pp.disponibilidade] || pp.disponibilidade;
      Object.assign(ppSpec, pp.detalhes || {});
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
            '<p class="pp-price">' + priceText(pp) + '</p>' +
            (pp.descricao ? '<p class="pp-desc">' + esc(pp.descricao) + '</p>' : '') +
            '<dl class="spec">' + Object.keys(ppSpec).filter(function (k) { return ppSpec[k]; }).map(function (k) {
              return '<dt>' + esc(k) + '</dt><dd>' + esc(ppSpec[k]) + '</dd>';
            }).join('') + '</dl>' +
            '<div class="pp-actions">' +
              (canBuy(pp) ? '<button class="btn btn--primary" data-add="' + esc(pp.id) + '">' + esc(t('+ Sacola')) + '</button>'
                : '<p class="mono-small">' + (pp.preco == null ? t('Preço a definir. Fale comigo para saber mais.') : (DISP[pp.disponibilidade] || '')) + '</p>') +
              '<a class="btn" href="' + INICIO + '#contato">' + t('Tirar dúvidas') + '</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      // Você também pode gostar: primeiro os da mesma categoria, depois os outros (até 3)
      var rel = (DATA.produtos || []).filter(function (q) { return q.id !== pp.id; })
        .sort(function (x, y) { return (y.categoria === pp.categoria) - (x.categoria === pp.categoria); }).slice(0, 3);
      if (rel.length) {
        productPage.insertAdjacentHTML('beforeend', '<div class="pp-related"><h2 class="section-title">' + t('Você também pode gostar') + '</h2>' +
          '<div class="shop-grid vitrine vitrine--linha" id="pp-related">' + rel.map(productCard).join('') + '</div></div>');
      }
      productPage.addEventListener('click', function (e) {
        var t = e.target.closest('[data-foto]');
        if (!t) return;
        $('#pp-main').innerHTML = media(fotos[+t.getAttribute('data-foto')], pp.nome);
        $$('.pp-thumb', productPage).forEach(function (b) { b.classList.toggle('is-active', b === t); });
      });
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
    var m = media(p.imagem, p.titulo);
    var strip = '';
    for (var i = 0; i < 6; i++) strip += '<span>' + t(pagina ? 'VER PROJETO' : 'VER DETALHES') + ' ✦</span>';
    return '' +
      '<article class="card" data-cat="' + esc(p.categoria) + '" data-reveal>' +
        '<div class="card-item">' +
          floatOpen() + '<div class="card-media glass">' + m +
            '<div class="view-project" aria-hidden="true"><div class="marquee-track"><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div><div class="marquee-group">' + strip + '</div></div></div>' +
          '</div></div></div>' +
          '<div class="card-info">' +
            '<div class="card-title-wrap"><h3 class="card-title">' + esc(p.titulo) + '</h3></div>' +
            '<span class="card-meta">' + esc(p.tipo || CATEGORIAS[p.categoria] || p.categoria) + (p.ano ? ' · ' + esc(p.ano) : '') + '</span>' +
          '</div>' +
        '</div>' +
        (pagina
          ? '<a class="card-open" href="' + esc(linkTrabalho(p.id)) + '" aria-label="' + esc(t('Ver o projeto') + ': ' + p.titulo) + '"></a>'
          : '<button class="card-open" data-id="' + esc(p.id) + '" aria-label="' + esc(t('Ver detalhes') + ': ' + p.titulo) + '"></button>') +
      '</article>';
  }
  var grid = $('#portfolio-grid');
  if (grid) {
  // Página de trabalhos: todos. Página inicial: os de destaque, até o limite (data-limite).
  var selected = (DATA.trabalhos || []).filter(function (t) { return PAGINA === 'trabalhos' || t.destaque; })
    .slice(0, parseInt(grid.getAttribute('data-limite'), 10) || Infinity);
  grid.innerHTML = selected.map(workCard).join('');

  $$('.portfolio .filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter'), shown = 0;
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
    });
  });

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
  function blocoHtml(b, primeiro, titulo) {
    var h = '';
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

  /* ---------- [04] Flash Book ---------- */
  var ESTADO = { disponivel: 'Disponível', reservado: 'Reservado', tatuado: 'Tatuado' };
  var flashes = {};
  /* Flash book em formato de livro: capa, folhas que viram pela lombada e contracapa.
     Cada página mostra uma arte inteira e o nome dela embaixo, e só isso.
     Flashes com tamanho "pequena" seguidos dividem a mesma página, até 3 por página.
     No computador o livro abre em duas páginas (frente da folha = direita, verso = esquerda da dupla seguinte);
     no celular aparece uma página por vez, sempre à direita da lombada.
     Clique na metade direita para avançar e na esquerda para voltar; setas, teclado, arrastar e segurar também. */
  function flashPage(f) {
    flashes[f.id] = f;
    // a imagem só é baixada quando a folha chega perto (ver fbPerto): o livro abre rápido
    var img = f.imagem
      ? '<img data-src="' + esc(caminho(f.imagem)) + '" alt="' + esc(f.nome) + '" decoding="async" />'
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
  var fbSheets = [], fbAt = 0, fbMax = 0, fbFaixa = [], fbSolo = false, fbConteudo = [];
  var LUPA_SVG = '<svg class="fb-lupa-ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 13l5.5 5.5M8.5 5.5v6M5.5 8.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  /* Na página inicial o livro só baixa as artes quando chega perto da tela (o site abre leve);
     na página dos flashes, já de cara. */
  var fbAtivo = PAGINA !== 'inicio' || !('IntersectionObserver' in window);
  /* Celular: uma página por vez, sempre do lado direito da lombada. Cada folha mostra uma página só
     (o verso é papel em branco) e, ao virar, some pela lombada: dá para ver todas as páginas sem cortar nenhuma. */
  var fbMQ = window.matchMedia('(max-width: 700px)');
  function buildBook() {
    var list = DATA.flashes || [], pages = [];
    fbSolo = fbMQ.matches;
    fbFaixa = [null]; // números dos flashes em cada página (a capa não tem)
    var cover = '<div class="fb-cover"><span class="fb-cover__frame"></span><p class="fb-cover__name">Marco Surreal</p><p class="fb-cover__title">Flash<br>Book</p><span class="fb-cover__hint">' + esc(t('Abrir ✦')) + '</span></div>';
    var back = '<div class="fb-cover fb-cover--back' + (fbSolo ? ' fb-cover--fim' : '') + '"><span class="fb-cover__frame"></span><span class="fb-cover__emblema" aria-hidden="true"></span><p class="fb-cover__name">Marco Surreal</p></div>';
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
    fbConteudo = pages.slice(1); // as páginas com arte (sem capa e contracapa): é o que a lupa mostra
    var html = '', n;
    if (fbSolo) {
      pages.push(back);
      n = pages.length;
      for (var s = 0; s < n; s++) {
        var tipo = s === 0 ? ' fb-leaf--capa' : (s === n - 1 ? ' fb-leaf--capa fb-leaf--fim' : '');
        html += '<div class="fb-leaf' + tipo + '" style="z-index:' + (n - s) + '">' +
          '<div class="fb-page fb-page--front">' + pages[s] + '</div>' +
          '<div class="fb-page fb-page--back">' + blank + '</div></div>';
      }
    } else {
      if (pages.length % 2 === 0) pages.push(blank);
      pages.push(back);
      n = pages.length / 2;
      for (var sIdx = 0; sIdx < n; sIdx++) {
        var tipoFolha = sIdx === 0 ? ' fb-leaf--capa' : (sIdx === n - 1 ? ' fb-leaf--contra' : '');
        html += '<div class="fb-leaf' + tipoFolha + '" style="z-index:' + (n - sIdx) + '">' +
          '<div class="fb-page fb-page--front">' + pages[2 * sIdx] + '</div>' +
          '<div class="fb-page fb-page--back">' + pages[2 * sIdx + 1] + '</div></div>';
      }
    }
    // capa dura por baixo das folhas (a moldura do livro aberto)
    var capaDura = '<div class="fb-board fb-board--esq" aria-hidden="true"></div><div class="fb-board fb-board--dir" aria-hidden="true"></div>';
    var seta = function (id, rot, d, dupla) {
      var p = d > 0 ? 'M1 6h17M13 1l5 5-5 5' : 'M19 6H2M7 1 2 6l5 5';
      var p2 = dupla ? (d > 0 ? '<path d="M7 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/>' : '<path d="M13 1 8 6l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/>') : '';
      return '<button class="shop-arrow' + (dupla ? ' fb-pula' : '') + '" id="' + id + '" aria-label="' + rot + '"><svg class="arw" viewBox="0 0 20 12" aria-hidden="true"><path d="' + p + '" fill="none" stroke="currentColor" stroke-width="1.6"/>' + p2 + '</svg></button>';
    };
    fbook.classList.toggle('fb--solo', fbSolo);
    fbook.innerHTML = '<div class="fb-stage" tabindex="0" aria-label="' + esc(t('Flash book: use as setas para folhear')) + '"><div class="fb-book is-closed" id="fb-book">' + capaDura + html + '</div></div>' +
      '<div class="fb-nav">' + seta('fb-prev3', t('Voltar 3 folhas'), -1, true) + seta('fb-prev', t('Página anterior'), -1) +
      '<span class="mono-small" id="fb-label"></span>' + seta('fb-next', t('Próxima página'), 1) + seta('fb-next3', t('Avançar 3 folhas'), 1, true) + '</div>' +
      '<button class="btn' + (PAGINA === 'inicio' ? ' btn--primary' : '') + ' fb-lupa-btn" type="button" id="fb-lupa-btn">' + LUPA_SVG + '<span>' + esc(t('Ver de perto')) + '</span></button>';
    fbSheets = $$('.fb-leaf', fbook);
    fbMax = fbSolo ? fbSheets.length - 1 : fbSheets.length;
    fbAt = 0;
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
    var perto = fbSolo ? 3 : 4;
    fbSheets.forEach(function (sh, i) {
      var flip = i < fbAt;
      if (flip !== sh.classList.contains('is-flipped')) {
        var atraso = instant || reduceMotion ? 0 : mudam.indexOf(sh) * 110;
        sh.style.transitionDelay = atraso + 'ms';
        // a folha que está virando fica por cima das outras durante o giro (a mais recente por cima)
        sh.style.zIndex = 100 + (sh._ordem = (fbShow._seq = (fbShow._seq || 0) + 1));
        if (!instant && !reduceMotion) sh.classList.add('is-virando');
        clearTimeout(sh._t); sh._t = setTimeout(function () { sh.style.zIndex = sh.classList.contains('is-flipped') ? i + 1 : n - i; sh.style.transitionDelay = ''; sh.classList.remove('is-virando'); }, instant || reduceMotion ? 0 : 600 + atraso);
      } else if (!sh.classList.contains('is-virando')) sh.style.zIndex = flip ? i + 1 : n - i;
      sh.classList.toggle('is-flipped', flip);
      fbPerto(sh, i >= fbAt - perto && i <= fbAt + 3);
    });
    book.classList.toggle('is-closed', fbAt === 0);
    book.classList.toggle('is-end', !fbSolo && fbAt === n);
    book.classList.toggle('is-fim', fbSolo && fbAt === fbMax);
    $('#fb-prev').disabled = $('#fb-prev3').disabled = fbAt === 0;
    $('#fb-next').disabled = $('#fb-next3').disabled = fbAt === fbMax;
    var label;
    if (fbAt === 0) label = t('Capa');
    else if (fbAt === fbMax) label = t('Contracapa');
    else if (fbSolo) {
      var pg = fbFaixa[fbAt];
      label = t('{a} de {b}', { a: pg[0] === pg[1] ? pg[0] : pg[0] + '–' + pg[1], b: total });
    } else {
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
  function fbBaixa(im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }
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
  function fbGo(d) { var t = Math.max(0, Math.min(fbMax, fbAt + d)); if (t !== fbAt) { fbAtivo = true; fbAt = t; fbShow(); fbFila(); } }
  /* Para que lado vai o clique: decide pela posição do clique, não pela folha embaixo do dedo.
     Assim, clicar várias vezes rápido (até durante a animação) sempre continua virando para o mesmo lado,
     em vez de pegar a folha que ainda está no ar e desfazer a virada. */
  function fbLado(x) {
    if (fbAt === 0) return 1;
    if (fbAt === fbMax) return -1;
    var r = $('.fb-stage', fbook).getBoundingClientRect();
    if (fbSolo) return x < r.left + r.width * 0.22 ? -1 : 1; // celular: borda esquerda volta, o resto avança
    return x < r.left + r.width / 2 ? -1 : 1;
  }
  buildBook();
  // girou o celular ou mudou o tamanho da janela: monta o livro do outro jeito, na mesma página
  fbMQ.addEventListener('change', function () {
    var pagina = fbSolo ? fbAt : Math.max(0, 2 * fbAt - 1);
    var era = fbAt === fbMax;
    buildBook();
    fbAt = era ? fbMax : Math.min(fbMax, fbSolo ? pagina : Math.ceil(pagina / 2));
    fbShow(true); fbFila();
  });
  if (document.readyState === 'complete') setTimeout(fbFila, 600);
  else window.addEventListener('load', function () { setTimeout(fbFila, 600); }, { once: true });
  if (!fbAtivo) {
    var fbIO = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      fbIO.disconnect(); fbAtivo = true; fbShow(true);
    }, { rootMargin: '600px 0px' });
    fbIO.observe(fbook);
  }
  // Vindo do livro fechado da página inicial (?abrir=1): o livro já abre sozinho na primeira dupla
  if (new URLSearchParams(window.location.search).get('abrir')) setTimeout(function () { fbGo(1); }, reduceMotion ? 0 : 650);
  fbook.addEventListener('click', function (e) {
    if (fbook._swiped) { fbook._swiped = false; return; }
    if (fbook._segurou) { fbook._segurou = false; return; }
    if (e.target.closest('[data-flash], .fb-nav, .btn')) return;
    if (!e.target.closest('.fb-stage')) return;
    fbGo(fbLado(e.clientX));
  });
  // dois cliques rápidos não selecionam nada nem dão zoom
  fbook.addEventListener('dblclick', function (e) { if (e.target.closest('.fb-stage')) e.preventDefault(); });
  fbook.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { fbGo(1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { fbGo(-1); e.preventDefault(); }
  });
  /* Segurar o clique (ou o dedo) numa página ou numa seta: as folhas vão passando uma atrás da outra até soltar. */
  var fbX = null, fbSegura = null;
  function fbSolta() { clearTimeout(fbSegura); fbSegura = null; }
  fbook.addEventListener('pointerdown', function (e) {
    fbX = e.clientX;
    fbook._segurou = false;
    var d = 0, bt = e.target.closest('.fb-nav button');
    if (bt) d = /prev/.test(bt.id) ? -1 : 1;
    else if (e.target.closest('.fb-stage')) d = fbLado(e.clientX);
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
  // arrastar: curto vira 1 folha, arrasto longo vira 3 de uma vez
  fbook.addEventListener('pointerup', function (e) {
    if (fbX != null && !fbook._segurou && Math.abs(e.clientX - fbX) > 50) {
      fbook._swiped = true;
      var passo = Math.abs(e.clientX - fbX) > Math.min(260, window.innerWidth * 0.45) ? 3 : 1;
      fbGo(e.clientX < fbX ? passo : -passo);
    }
    fbX = null;
  });

  /* ---------- "Ver de perto": as páginas do flash book em tela cheia, com zoom ----------
     No computador mostra a dupla aberta; no celular, uma página. Clique (ou roda do mouse) aproxima e a arte
     acompanha o mouse; no celular, dois toques ou pinça aproximam, um dedo arrasta, e deslizar passa a página.
     Passar a página aqui também passa no livro. Voltar do celular fecha. */
  var lupa = null, lpAt = 0, lpAberta = false, lpHist = false, Z = { s: 1, x: 0, y: 0 };
  var lpToque = window.matchMedia('(hover: none)');
  function lpDupla() { return !fbSolo; }
  function lpPasso() { return lpDupla() ? 2 : 1; }
  function lpCria() {
    var sv = function (d) { return '<svg class="arw" viewBox="0 0 20 12" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'; };
    document.body.insertAdjacentHTML('beforeend',
      '<div class="fb-lupa" hidden role="dialog" aria-modal="true" aria-label="' + esc(t('Flash book de perto')) + '">' +
        '<div class="fb-lupa__topo"><span class="mono-small fb-lupa__num"></span>' +
          '<button class="fb-lupa__fechar" type="button" aria-label="' + esc(t('Fechar')) + '"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>' +
        '<div class="fb-lupa__palco"><div class="fb-lupa__folhas"></div></div>' +
        '<div class="fb-lupa__base"><button class="shop-arrow fb-lupa__prev" type="button" aria-label="' + esc(t('Página anterior')) + '">' + sv('M19 6H2M7 1 2 6l5 5') + '</button>' +
          '<p class="mono-small fb-lupa__dica"></p>' +
          '<button class="shop-arrow fb-lupa__next" type="button" aria-label="' + esc(t('Próxima página')) + '">' + sv('M1 6h17M13 1l5 5-5 5') + '</button></div>' +
      '</div>');
    lupa = $('.fb-lupa');
    $('.fb-lupa__fechar', lupa).addEventListener('click', function () { lpFecha(true); });
    $('.fb-lupa__prev', lupa).addEventListener('click', function () { lpMuda(-1); });
    $('.fb-lupa__next', lupa).addEventListener('click', function () { lpMuda(1); });
    lpGestos($('.fb-lupa__palco', lupa), $('.fb-lupa__folhas', lupa));
  }
  function lpRender() {
    var P = fbConteudo.length, folhas = $('.fb-lupa__folhas', lupa);
    var idx = (lpDupla() ? [lpAt, lpAt + 1] : [lpAt]).filter(function (i) { return i < P; });
    folhas.style.setProperty('--n', idx.length);
    folhas.innerHTML = idx.map(function (i) { return '<div class="fb-lupa__pg">' + fbConteudo[i].replace(/ data-src=/g, ' src=') + '</div>'; }).join('');
    var a = fbFaixa[idx[0] + 1][0], b = fbFaixa[idx[idx.length - 1] + 1][1];
    $('.fb-lupa__num', lupa).textContent = t('{a} de {b}', { a: a === b ? a : a + '–' + b, b: (DATA.flashes || []).length });
    $('.fb-lupa__prev', lupa).disabled = lpAt === 0;
    $('.fb-lupa__next', lupa).disabled = lpAt + lpPasso() >= P;
    Z = { s: 1, x: 0, y: 0 }; lpAplica(false);
    // já baixa as artes da próxima vista, para passar sem esperar
    fbConteudo.slice(lpAt + lpPasso(), lpAt + 2 * lpPasso()).join('').replace(/data-src="([^"]+)"/g, function (m, s) { new Image().src = s.replace(/&amp;/g, '&'); return m; });
  }
  function lpMuda(d) {
    var P = fbConteudo.length, novo = lpAt + d * lpPasso();
    if (novo < 0 || novo >= P) return;
    lpAt = novo; lpRender();
    // o livro acompanha, por baixo da lupa
    fbAt = lpDupla() ? lpAt / 2 + 1 : lpAt + 1; fbAtivo = true; fbShow(true); fbFila();
  }
  function lpAbre() {
    if (!lupa) lpCria();
    var P = fbConteudo.length;
    if (!P) return;
    if (lpDupla()) { var k = Math.min(Math.max(fbAt, 1), Math.ceil(P / 2)); lpAt = 2 * (k - 1); }
    else lpAt = Math.min(Math.max(fbAt - 1, 0), P - 1);
    lupa.hidden = false; lpAberta = true; lock(true);
    requestAnimationFrame(function () { lupa.classList.add('is-aberta'); });
    lpRender();
    try { history.pushState({ fbLupa: 1 }, ''); lpHist = true; } catch (e) { lpHist = false; }
    $('.fb-lupa__fechar', lupa).focus({ preventScroll: true });
  }
  function lpFecha(voltar) {
    if (!lpAberta) return;
    lpAberta = false; lock(false);
    lupa.classList.remove('is-aberta');
    setTimeout(function () { if (!lpAberta) { lupa.hidden = true; $('.fb-lupa__folhas', lupa).innerHTML = ''; } }, 260);
    if (voltar && lpHist) history.back();
    lpHist = false;
    var bt = $('#fb-lupa-btn'); if (bt) bt.focus({ preventScroll: true });
  }
  window.addEventListener('popstate', function () { if (lpAberta) { lpHist = false; lpFecha(false); } });
  document.addEventListener('keydown', function (e) {
    if (!lpAberta) return;
    if (e.key === 'Escape') { lpFecha(true); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { lpMuda(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { lpMuda(-1); e.preventDefault(); }
    else if (e.key === 'Tab') { // o foco fica dentro da lupa
      var foc = $$('button:not(:disabled)', lupa), i = foc.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === foc.length - 1) { foc[e.shiftKey ? foc.length - 1 : 0].focus(); e.preventDefault(); }
    }
  });
  fbook.addEventListener('click', function (e) { if (e.target.closest('#fb-lupa-btn')) lpAbre(); });
  // girou o celular com a lupa aberta: passa a mostrar a dupla (ou uma página) do mesmo ponto
  fbMQ.addEventListener('change', function () { if (lpAberta) { if (lpDupla()) lpAt -= lpAt % 2; lpRender(); } });
  function lpAplica(anim) {
    var folhas = $('.fb-lupa__folhas', lupa);
    folhas.style.transition = anim && !reduceMotion ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    folhas.style.transform = 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')';
    var perto = Z.s > 1.01;
    lupa.classList.toggle('is-zoom', perto);
    $('.fb-lupa__dica', lupa).textContent = lpToque.matches
      ? t(perto ? 'Arraste para ver os detalhes' : 'Dois toques ou pinça para aproximar')
      : t(perto ? 'Clique para afastar' : 'Clique na arte para aproximar');
  }
  function lpGestos(palco, folhas) {
    // medida das páginas sem o zoom (o zoom cresce a partir do canto de cima, à esquerda)
    function base() { var r = folhas.getBoundingClientRect(); return { l: r.left - Z.x, t: r.top - Z.y, w: r.width / Z.s, h: r.height / Z.s }; }
    function limita() {
      var b = base(), R = palco.getBoundingClientRect(), W = b.w * Z.s, H = b.h * Z.s;
      Z.x = W <= R.width ? R.left + (R.width - W) / 2 - b.l : Math.min(R.left - b.l, Math.max(R.right - W - b.l, Z.x));
      Z.y = H <= R.height ? R.top + (R.height - H) / 2 - b.t : Math.min(R.top - b.t, Math.max(R.bottom - H - b.t, Z.y));
    }
    function zoomEm(px, py, s2) {
      var b = base(), cx = (px - b.l - Z.x) / Z.s, cy = (py - b.t - Z.y) / Z.s;
      Z.s = s2; Z.x = px - b.l - cx * s2; Z.y = py - b.t - cy * s2; limita();
    }
    function zera() { Z = { s: 1, x: 0, y: 0 }; }
    // mouse: com zoom, a arte acompanha o mouse (borda da tela = borda da arte)
    function segue(px, py) {
      var b = base(), R = palco.getBoundingClientRect(), W = b.w * Z.s, H = b.h * Z.s;
      var fx = Math.min(1, Math.max(0, (px - R.left) / R.width)), fy = Math.min(1, Math.max(0, (py - R.top) / R.height));
      Z.x = W <= R.width ? R.left + (R.width - W) / 2 - b.l : R.left - fx * (W - R.width) - b.l;
      Z.y = H <= R.height ? R.top + (R.height - H) / 2 - b.t : R.top - fy * (H - R.height) - b.t;
    }
    var pts = {}, g = null, toqueAnt = 0, tx = 0, ty = 0, rato = null;
    function lista() { return Object.keys(pts).map(function (k) { return pts[k]; }); }
    function meio(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
    function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
    function inicioPinca() {
      var p = lista(), m = meio(p[0], p[1]), b = base();
      g = { tipo: 'pinca', d0: dist(p[0], p[1]), s0: Z.s, cx: (m.x - b.l - Z.x) / Z.s, cy: (m.y - b.t - Z.y) / Z.s };
    }
    function inicioUm(p) { g = { tipo: 'um', x0: p.x, y0: p.y, zx: Z.x, zy: Z.y, s: Z.s, longe: false }; }
    palco.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') { if (e.button === 0) rato = { x: e.clientX, y: e.clientY }; return; }
      try { palco.setPointerCapture(e.pointerId); } catch (er) { /* ok */ }
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var n = lista().length;
      if (n === 2) inicioPinca(); else if (n === 1) inicioUm(pts[e.pointerId]);
    });
    palco.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse') { if (Z.s > 1.01) { segue(e.clientX, e.clientY); lpAplica(false); } return; }
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var p = lista();
      if (g && g.tipo === 'pinca' && p.length >= 2) {
        var m = meio(p[0], p[1]), b = base(), s2 = Math.min(4, Math.max(1, g.s0 * dist(p[0], p[1]) / g.d0));
        Z.s = s2; Z.x = m.x - b.l - g.cx * s2; Z.y = m.y - b.t - g.cy * s2; limita(); lpAplica(false);
      } else if (g && g.tipo === 'um') {
        var dx = e.clientX - g.x0, dy = e.clientY - g.y0;
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) g.longe = true;
        if (Z.s > 1.01) { Z.x = g.zx + dx; Z.y = g.zy + dy; limita(); lpAplica(false); }
        else { folhas.style.transition = 'none'; folhas.style.transform = 'translate(' + dx * 0.6 + 'px,0)'; } // a página acompanha o dedo
      }
    });
    function solta(e, cancelou) {
      if (e.pointerType === 'mouse') {
        if (cancelou || !rato || e.button !== 0) { rato = null; return; }
        var andou = Math.abs(e.clientX - rato.x) + Math.abs(e.clientY - rato.y); rato = null;
        if (andou > 6) return;
        if (Z.s > 1.01) zera(); else { Z.s = 2.2; segue(e.clientX, e.clientY); }
        lpAplica(true); return;
      }
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      var resto = lista();
      if (g && g.tipo === 'pinca') {
        if (Z.s < 1.05) { zera(); lpAplica(true); }
        if (resto.length === 1) inicioUm(resto[0]); else g = null;
        return;
      }
      if (!g || resto.length || cancelou) { g = null; return; }
      var dx = e.clientX - g.x0, dy = e.clientY - g.y0, era = g; g = null;
      if (era.s <= 1.01) {
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { lpMuda(dx < 0 ? 1 : -1); lpAplica(false); return; }
        lpAplica(true); // volta para o lugar
      }
      if (era.longe) return;
      // dois toques rápidos no mesmo lugar: aproxima ali (ou afasta, se já está perto)
      var agora = Date.now();
      if (agora - toqueAnt < 320 && Math.abs(e.clientX - tx) < 30 && Math.abs(e.clientY - ty) < 30) {
        toqueAnt = 0;
        if (Z.s > 1.01) zera(); else zoomEm(e.clientX, e.clientY, 2.5);
        lpAplica(true);
      } else { toqueAnt = agora; tx = e.clientX; ty = e.clientY; }
    }
    palco.addEventListener('pointerup', function (e) { solta(e, false); });
    palco.addEventListener('pointercancel', function (e) { solta(e, true); });
    palco.addEventListener('wheel', function (e) {
      e.preventDefault();
      var s2 = Math.min(4, Math.max(1, Z.s * Math.exp(-e.deltaY * 0.0022)));
      if (s2 <= 1.01) zera(); else { Z.s = s2; segue(e.clientX, e.clientY); }
      lpAplica(false);
    }, { passive: false });
    palco.addEventListener('dblclick', function (e) { e.preventDefault(); });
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
  var cart = loadCart();
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY)) || {};
      var clean = {};
      Object.keys(raw).forEach(function (id) {
        var p = products[id];
        if (p && canBuy(p)) clean[id] = Math.min(p.estoque, Math.max(1, parseInt(raw[id], 10) || 1));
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

  function renderCart(bump) {
    var ids = Object.keys(cart);
    var list = $('#cart-list');
    var total = 0, count = 0;
    if (!ids.length) {
      list.innerHTML = '<li class="cart-empty">' + t('A sacola está vazia.') + '</li>';
    } else {
      list.innerHTML = ids.map(function (id) {
        var p = products[id], q = cart[id];
        total += p.preco * q; count += q;
        return '' +
          '<li class="cart-item">' +
            '<div><h4>' + esc(p.nome) + '</h4><p class="mono-small">' + brl.format(p.preco) + (p.estoque === 1 ? ' · ' + esc(t('peça única')) : '') + '</p></div>' +
            '<div class="qty">' +
              '<button data-dec="' + esc(id) + '" aria-label="' + esc(t('Diminuir quantidade de {nome}', { nome: p.nome })) + '">−</button>' +
              '<span aria-live="polite">' + q + '</span>' +
              '<button data-inc="' + esc(id) + '" aria-label="' + esc(t('Aumentar quantidade de {nome}', { nome: p.nome })) + '"' + (q >= p.estoque ? ' disabled' : '') + '>+</button>' +
            '</div>' +
          '</li>';
      }).join('');
    }
    $('#cart-total').textContent = brl.format(total);
    $('#bag-count').textContent = count;
    $('#checkout').disabled = !ids.length;
    if (bump) { bagBtn.classList.remove('bump'); void bagBtn.offsetWidth; bagBtn.classList.add('bump'); }
    saveCart();
  }
  function addToCart(id) {
    var p = products[id];
    if (!p || !canBuy(p)) return;
    cart[id] = Math.min(p.estoque, (cart[id] || 0) + 1);
    $('#cart-status').textContent = '';
    renderCart(true);
    closeModal();
    setDrawer(true);
  }

  // Botões de produto podem estar na loja ou dentro do modal
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) addToCart(add.getAttribute('data-add'));
  });

  $('#cart-list').addEventListener('click', function (e) {
    var inc = e.target.closest('[data-inc]');
    var dec = e.target.closest('[data-dec]');
    if (inc) {
      var id = inc.getAttribute('data-inc');
      cart[id] = Math.min(products[id].estoque, cart[id] + 1);
    } else if (dec) {
      var d = dec.getAttribute('data-dec');
      cart[d] -= 1;
      if (cart[d] <= 0) delete cart[d];
    } else return;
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
    var items = Object.keys(cart).map(function (id) { return { id: id, nome: products[id].nome, preco: products[id].preco, quantidade: cart[id] }; });
    window.Commerce.checkout(items).catch(function () {
      // Sem plataforma conectada: nenhum pedido é criado e a sacola fica como está.
      st.className = 'form-status err';
      st.textContent = t('Demonstração: a loja ainda não está conectada a uma plataforma de pagamento. Nenhum pedido foi feito.');
    });
  });

  renderCart(false);

  /* ---------- Entrada dos elementos + linhas ---------- */
  $$('[data-tilt]').forEach(bindTilt);
  drifts = $$('.drift');
  $$('.portfolio-grid .card').forEach(bindCard);
  var targets = $$('[data-reveal], .lines');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-visible'); });
  }

  /* ---------- Esc fecha camadas ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) closeModal();
    else if (drawer.classList.contains('is-open')) setDrawer(false);
  });

  $('#year').textContent = new Date().getFullYear();

}).catch(function (e) { console.error(e); });
