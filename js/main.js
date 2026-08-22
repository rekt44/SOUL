/* Comportamentos base do cabecalho: sombra ao rolar e menu no celular. */

(function () {
  "use strict";

  var cabecalho = document.getElementById("cabecalho");
  var navegacao = document.getElementById("navegacao");
  var botaoMenu = document.getElementById("abrirMenu");

  /* Sombra sutil assim que a pagina sai do topo. */
  if (cabecalho) {
    var marcarRolagem = function () {
      cabecalho.classList.toggle("is-preso", window.scrollY > 8);
    };
    marcarRolagem();
    window.addEventListener("scroll", marcarRolagem, { passive: true });
  }

  /* Ano do rodape, para o direito autoral nao envelhecer sozinho. */
  document.querySelectorAll("[data-ano]").forEach(function (no) {
    no.textContent = String(new Date().getFullYear());
  });

  /* Menu no celular. */
  if (botaoMenu && navegacao) {
    var alternarMenu = function (abrir) {
      navegacao.classList.toggle("is-aberto", abrir);
      botaoMenu.setAttribute("aria-expanded", String(abrir));
      document.body.style.overflow = abrir ? "hidden" : "";
    };

    botaoMenu.addEventListener("click", function () {
      alternarMenu(!navegacao.classList.contains("is-aberto"));
    });

    navegacao.addEventListener("click", function (evento) {
      if (evento.target.closest(".navegacao__item")) alternarMenu(false);
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") alternarMenu(false);
    });
  }

  /* Fundo da hero: quem pediu menos movimento fica com a foto parada. */
  var fundo = document.querySelector("[data-fundo]");
  if (fundo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    fundo.removeAttribute("autoplay");
    fundo.pause();
  }
})();
