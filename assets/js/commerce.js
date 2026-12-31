/*
 * CAMADA DE COMÉRCIO
 * ------------------------------------------------------------
 * A sacola do site fala só com este objeto.
 *
 * Prints e camisetas são feitos e enviados pela YouDraw (loja "marcosurreal" na YD Store).
 * O pagamento (Pix e cartão), o frete e o pedido ficam no checkout da YouDraw; o site só leva o comprador até lá.
 *
 * Dois caminhos, nesta ordem:
 * 1) Sacola com vários itens: cria o carrinho pela API da vitrine da YouDraw (POST carrinhos) e vai para o checkout_url.
 *    Só funciona com a loja no modo "Só checkout" (painel da YouDraw › Configurações › Forma de uso) e com o endereço
 *    do site cadastrado em "Domínios do site". Antes disso a API não responde, e o site passa para o caminho 2.
 * 2) Um item só: link direto do checkout (youdraw.store/<loja>/checkout?produto=..&variante=..), que funciona em
 *    qualquer modo. Ele compra 1 unidade.
 * Guia: https://docs.youdraw.com.br/guides/so-checkout
 *
 * Peças que não são da YouDraw (cerâmica, pintura) não passam por aqui: são vendidas direto com o Marco.
 */
window.Commerce = (function () {
  'use strict';
  var LOJA = 'marcosurreal';
  // identificador público da loja na YouDraw (UUID). Se a API responder 404 com a loja já em "Só checkout",
  // confira o id no painel: Checkout › Conexão › Baixar guia (.md).
  var LOJA_ID = 'a801ffcf-ceaf-480f-8238-b1f76c741011';
  var API = 'https://api.youdraw.com.br/api/storefront/v1/lojas/' + LOJA_ID;
  var CHECKOUT = 'https://youdraw.store/' + LOJA + '/checkout';

  function falha(motivo) { var e = new Error(motivo); e.motivo = motivo; return e; }
  function linkDireto(item) {
    return CHECKOUT + '?produto=' + encodeURIComponent(item.youdraw.produto) + '&variante=' + encodeURIComponent(item.youdraw.variante);
  }
  /** Carrinho pela API da vitrine. Resolve com o checkout_url; rejeita se a API não aceitar. */
  function criarCarrinho(items) {
    return fetch(API + '/carrinhos', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ itens: items.map(function (i) {
        return { produto: i.youdraw.produto, variante: i.youdraw.variante, quantidade: i.quantidade };
      }) })
    }).then(function (r) {
      if (!r.ok) throw falha('api-' + r.status);
      return r.json();
    }).then(function (res) {
      var url = res && res.data && res.data.checkout_url;
      if (!url) throw falha('api-sem-url');
      return url;
    });
  }

  /** Carrinho com vários itens pelo Worker do site (rota /api/carrinho). Precisa do e-mail de quem compra. */
  function carrinhoPeloSite(items, contato) {
    if (!contato || !contato.email) return Promise.reject(falha('sem-email'));
    return fetch('/api/carrinho', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: contato.email, nome: contato.nome || '', itens: items.map(function (i) {
        return { produto: i.youdraw.produto, variante: i.youdraw.variante, quantidade: i.quantidade };
      }) })
    }).then(function (r) {
      if (!r.ok) throw falha('site-' + r.status);
      return r.json();
    }).then(function (res) {
      if (!res || !res.checkout_url) throw falha('site-sem-url');
      return res.checkout_url;
    });
  }

  return {
    /** true: a sacola leva ao pagamento de verdade. */
    connected: true,

    /** O item pode ir para o checkout da YouDraw? */
    vendeAqui: function (item) { return !!(item && item.youdraw && item.youdraw.produto && item.youdraw.variante); },

    /**
     * Recebe [{ id, nome, preco, quantidade, youdraw: { produto, variante } | null }].
     * Leva o navegador ao checkout. Rejeita com e.motivo:
     *   'fora-da-youdraw' há item que não é da YouDraw (vendido direto com o Marco)
     *   'um-por-vez'      vários itens e a API ainda não está ligada
     */
    checkout: function (items, contato) {
      var self = this;
      if (!items.length) return Promise.reject(falha('vazio'));
      if (!items.every(function (i) { return self.vendeAqui(i); })) return Promise.reject(falha('fora-da-youdraw'));
      // um item só (com qualquer quantidade): o link direto abre o checkout, que tem o + e − da quantidade
      var umSo = items.length === 1;
      return criarCarrinho(items).catch(function () {
        // rodada 103: sem o Só checkout, o carrinho com vários itens sai pelo Worker do site (worker/index.js)
        return carrinhoPeloSite(items, contato);
      }).catch(function () {
        if (umSo) return linkDireto(items[0]);
        throw falha('um-por-vez');
      }).then(function (url) {
        window.location.href = url;
        return url;
      });
    },

    /** Link direto do checkout para um item (botão "Comprar agora" da página do produto). */
    linkDireto: linkDireto
  };
})();
