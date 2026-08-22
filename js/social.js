/* Reels da esteira do Instagram.

   Duas coisas acontecem aqui. Primeiro a esteira e repetida ate cobrir a
   tela: com um bloco so, a animacao chegava ao fim e sobrava fundo vazio
   ate recomecar. Depois, cada video so busca o proprio mp4 quando chega
   perto da tela e para de tocar assim que sai, entao quem nunca rolar ate
   aqui nao baixa nada e o aparelho nao decodifica a esteira inteira. */

(function () {
  "use strict";

  var trilho = document.querySelector("[data-trilho]");
  if (!trilho) return;

  var esteira = trilho.parentNode;
  var parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var estreito = window.matchMedia("(max-width: 720px)").matches;

  /* Velocidade em pixels por segundo. A duracao sai do tamanho do bloco,
     senao blocos maiores passariam mais rapido. */
  var VELOCIDADE = 34;

  var repetir = function () {
    var itens = Array.prototype.slice.call(trilho.children);
    if (!itens.length) return;

    var estilo = window.getComputedStyle(trilho);
    var vao = parseFloat(estilo.gap) || 0;
    var passo = 0;
    itens.forEach(function (item) { passo += item.getBoundingClientRect().width + vao; });
    if (!passo) return;

    /* Precisa sobrar bloco a direita durante todo o percurso: o trilho
       anda um passo, entao o total tem de passar de tela + passo. */
    var alvo = esteira.getBoundingClientRect().width + passo;
    var voltas = 0;
    while (trilho.getBoundingClientRect().width < alvo && voltas < 8) {
      itens.forEach(function (item) {
        var copia = item.cloneNode(true);
        copia.setAttribute("aria-hidden", "true");
        var video = copia.querySelector("video");
        if (video) video.setAttribute("tabindex", "-1");
        trilho.appendChild(copia);
      });
      voltas++;
    }

    trilho.style.setProperty("--passo", passo + "px");
    trilho.style.setProperty("--tempo", (passo / VELOCIDADE).toFixed(1) + "s");
  };

  if (!parado && !estreito) repetir();

  var videos = Array.prototype.slice.call(trilho.querySelectorAll("[data-reel]"));
  if (!videos.length) return;

  var ligar = function (video) {
    if (!video.src) video.src = video.dataset.src;
    if (parado) return;
    var promessa = video.play();
    /* Navegador pode recusar o autoplay; nesse caso fica a capa parada. */
    if (promessa && promessa.catch) promessa.catch(function () {});
  };

  if (!("IntersectionObserver" in window)) {
    videos.forEach(ligar);
    return;
  }

  var vigia = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      var video = entrada.target;
      if (entrada.isIntersecting) ligar(video);
      else if (!video.paused) video.pause();
    });
  }, { rootMargin: "120px", threshold: 0.2 });

  videos.forEach(function (video) { vigia.observe(video); });

  /* Aba escondida nao precisa de video rodando. */
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) return;
    videos.forEach(function (video) { if (!video.paused) video.pause(); });
  });
})();
