/* Troca de sabor da linha de naturais. Cada sabor e uma cena inteira ja
   assada em img/naturais/cena-<slug>.jpg, entao trocar de sabor e trocar
   o src da foto. As fotos vizinhas so sao buscadas depois da primeira
   escolha, para a pagina abrir leve. */

(function () {
  "use strict";

  var cena = document.querySelector("[data-cena]");
  var regua = document.querySelector("[data-regua]");
  if (!cena || !regua) return;

  var itens = Array.prototype.slice.call(regua.querySelectorAll(".regua__item"));
  var carregadas = {};
  var adiantado = false;

  var caminho = function (sabor) {
    return "img/naturais/cena-" + sabor + ".jpg";
  };

  /* Depois da primeira troca vale buscar o resto em segundo plano: a
     pessoa ja demonstrou que vai passear pelos sabores. */
  var adiantar = function () {
    if (adiantado) return;
    adiantado = true;
    itens.forEach(function (item) {
      var sabor = item.dataset.sabor;
      if (carregadas[sabor]) return;
      carregadas[sabor] = true;
      new Image().src = caminho(sabor);
    });
  };

  var escolher = function (sabor) {
    var alvo = null;
    itens.forEach(function (item) {
      var ativo = item.dataset.sabor === sabor;
      item.classList.toggle("is-ativo", ativo);
      item.setAttribute("aria-pressed", String(ativo));
      if (ativo) alvo = item;
    });
    if (!alvo) return;

    cena.src = caminho(sabor);
    cena.alt = alvo.dataset.alt || alvo.textContent.trim();

    /* Mantem o sabor escolhido visivel quando a regua rola de lado. */
    if (regua.scrollWidth > regua.clientWidth) {
      var meio = alvo.offsetLeft + alvo.offsetWidth / 2 - regua.clientWidth / 2;
      regua.scrollTo({ left: meio, behavior: "smooth" });
    }
    adiantar();
  };

  regua.addEventListener("click", function (evento) {
    var item = evento.target.closest(".regua__item");
    if (item) escolher(item.dataset.sabor);
  });

  regua.addEventListener("keydown", function (evento) {
    var passo = evento.key === "ArrowRight" ? 1 : evento.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    var atual = itens.findIndex(function (item) { return item.classList.contains("is-ativo"); });
    var proximo = itens[(atual + passo + itens.length) % itens.length];
    evento.preventDefault();
    escolher(proximo.dataset.sabor);
    proximo.focus();
  });

  /* As pilulas de categoria levam ao sabor que melhor representa cada uma. */
  document.querySelectorAll("[data-ir]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      escolher(botao.dataset.ir);
    });
  });
})();
