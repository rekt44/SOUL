/* =========================================================
   Vitrine e sacola.

   A sacola vive no navegador do cliente (localStorage). Nada e
   enviado para servidor nenhum. Ao fechar o pedido, o site monta a
   mensagem e abre a conversa do WhatsApp da loja.

   Qualquer elemento com data-vitrine vira uma grade de produtos:
     data-marca="Bold"     filtra pela marca
     data-destaques        mostra so os produtos marcados como destaque
     data-limite="8"       corta a lista nesse numero
   ========================================================= */

(function () {
  "use strict";

  var CHAVE = "soul_sacola_v1";
  var NS = "http://www.w3.org/2000/svg";

  /* Espelho em memoria. Serve quando o navegador bloqueia o
     localStorage (aba anonima do Safari, arquivo aberto direto do
     disco). Nesses casos a sacola vale so enquanto a aba fica aberta. */
  var memoria = {};

  var painel = null;

  /* ---------- Ajudantes ---------- */

  function emReais(centavos) {
    return (centavos / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function ativos() {
    return CATALOGO.filter(function (p) { return p.ativo; });
  }

  function acharProduto(id) {
    return CATALOGO.find(function (p) { return p.id === id && p.ativo; });
  }

  function elemento(tag, classe, texto) {
    var no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined) no.textContent = texto;
    return no;
  }

  function svg(classe, caminhos, viewBox) {
    var no = document.createElementNS(NS, "svg");
    no.setAttribute("class", classe);
    no.setAttribute("viewBox", viewBox || "0 0 24 24");
    no.setAttribute("aria-hidden", "true");
    caminhos.forEach(function (d) {
      var caminho = document.createElementNS(NS, "path");
      caminho.setAttribute("d", d);
      no.appendChild(caminho);
    });
    return no;
  }

  /* ---------- Estado da sacola ---------- */

  function lerSacola() {
    var dados;
    try {
      dados = JSON.parse(localStorage.getItem(CHAVE)) || memoria;
    } catch (erro) {
      dados = memoria;
    }
    /* Descarta o que saiu do catalogo desde a ultima visita do cliente. */
    var limpa = {};
    Object.keys(dados).forEach(function (id) {
      var qtd = dados[id];
      if (Number.isInteger(qtd) && qtd > 0 && acharProduto(id)) limpa[id] = qtd;
    });
    return limpa;
  }

  function gravarSacola(sacola) {
    memoria = sacola;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(sacola));
    } catch (erro) {
      /* Sem localStorage o site segue funcionando pelo espelho em memoria. */
    }
    pintarContador();
    pintarSacola();
  }

  function adicionar(id, delta) {
    if (!acharProduto(id)) return;

    var sacola = lerSacola();
    var qtd = (sacola[id] || 0) + (delta || 1);

    if (qtd <= 0) delete sacola[id];
    else sacola[id] = Math.min(qtd, 99);

    gravarSacola(sacola);
  }

  function itens() {
    var sacola = lerSacola();
    return Object.keys(sacola).map(function (id) {
      var produto = acharProduto(id);
      return {
        produto: produto,
        qtd: sacola[id],
        subtotal: produto.preco * sacola[id]
      };
    });
  }

  function totalDeItens() {
    return itens().reduce(function (soma, i) { return soma + i.qtd; }, 0);
  }

  function totalEmCentavos() {
    return itens().reduce(function (soma, i) { return soma + i.subtotal; }, 0);
  }

  /* ---------- Contador no cabecalho ---------- */

  function pintarContador() {
    var alvo = document.getElementById("contadorSacola");
    if (!alvo) return;

    var total = totalDeItens();
    alvo.textContent = String(total);
    alvo.hidden = total === 0;
  }

  /* ---------- Cartao de produto ---------- */

  /* Folha da marca, usada enquanto a foto do produto nao chega. */
  function marcaDagua() {
    return svg("produto__folha", [
      "M18 182C18 96 74 44 182 30 168 118 110 166 18 182Z",
      "M18 182C58 134 104 102 156 84",
      "M92 108C92 74 78 52 46 40"
    ], "0 0 200 200");
  }

  function cartaoDeProduto(produto) {
    var artigo = elemento("article", "produto");
    artigo.dataset.categoria = produto.categoria;
    artigo.dataset.peso = produto.peso;

    var palco = elemento("div", "produto__palco");

    if (produto.img) {
      var foto = document.createElement("img");
      foto.className = "produto__foto";
      foto.src = produto.img;
      foto.alt = produto.nome + " sabor " + produto.sabor + " " + produto.peso;
      foto.loading = "lazy";
      palco.appendChild(foto);
    } else {
      palco.appendChild(marcaDagua());
    }

    palco.appendChild(elemento("span", "produto__peso", produto.peso));

    var corpo = elemento("div", "produto__corpo");
    corpo.appendChild(elemento("p", "produto__marca", produto.marca));
    corpo.appendChild(elemento("h3", "produto__nome", produto.nome));
    corpo.appendChild(elemento("p", "produto__sabor", produto.sabor));

    var preco = elemento("p", "produto__preco");
    preco.appendChild(elemento("span", "produto__valor", emReais(produto.preco)));
    corpo.appendChild(preco);

    var botao = elemento("button", "produto__add", "Adicionar");
    botao.type = "button";
    botao.dataset.produto = produto.id;
    botao.setAttribute(
      "aria-label",
      "Adicionar " + produto.nome + " sabor " + produto.sabor + " à sacola"
    );
    corpo.appendChild(botao);

    artigo.appendChild(palco);
    artigo.appendChild(corpo);

    return artigo;
  }

  /* ---------- Vitrine ---------- */

  function montarVitrine(alvo) {
    var marca = alvo.dataset.marca;
    var soDestaques = alvo.hasAttribute("data-destaques");
    var limite = parseInt(alvo.dataset.limite, 10);

    var lista = ativos().filter(function (p) {
      if (marca && p.marca !== marca) return false;
      if (soDestaques && !p.destaque) return false;
      return true;
    });

    if (limite > 0) lista = lista.slice(0, limite);

    lista.forEach(function (produto) {
      alvo.appendChild(cartaoDeProduto(produto));
    });

    atualizarContagem(lista.length);
  }

  function atualizarContagem(quantos) {
    var contagem = document.querySelector("[data-contagem]");
    if (!contagem) return;
    contagem.textContent = quantos + (quantos === 1 ? " produto" : " produtos");
  }

  /* ---------- Filtro lateral ---------- */

  /* Os botoes nascem do proprio catalogo, entao a lateral so mostra o
     que a marca realmente tem. data-modo diz se o corte e por
     categoria (barras, wafers, whey) ou por peso (250g, 600g). */
  function montarFiltros() {
    var barra = document.querySelector("[data-filtros]");
    if (!barra) return;

    var marca = barra.dataset.marca;
    var campo = barra.dataset.modo === "peso" ? "peso" : "categoria";

    var lista = ativos().filter(function (p) {
      return !marca || p.marca === marca;
    });

    var contas = {};
    var ordem = [];
    lista.forEach(function (p) {
      var chave = p[campo];
      if (contas[chave] === undefined) { contas[chave] = 0; ordem.push(chave); }
      contas[chave]++;
    });
    ordem.sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });

    barra.appendChild(botaoDeFiltro("todos", "Tudo da marca", lista.length, true));
    ordem.forEach(function (chave) {
      barra.appendChild(botaoDeFiltro(chave, chave, contas[chave], false));
    });
  }

  function botaoDeFiltro(valor, rotulo, quantos, ligado) {
    var botao = elemento("button", "filtro" + (ligado ? " is-ativo" : ""));
    botao.type = "button";
    botao.dataset.filtro = valor;
    botao.setAttribute("aria-pressed", String(ligado));
    botao.appendChild(elemento("span", "filtro__rotulo", rotulo));
    botao.appendChild(elemento("span", "filtro__conta", String(quantos)));
    return botao;
  }

  function ligarFiltros() {
    var barra = document.querySelector("[data-filtros]");
    if (!barra) return;

    barra.addEventListener("click", function (evento) {
      var botao = evento.target.closest("[data-filtro]");
      if (!botao) return;

      var alvoCategoria = botao.dataset.filtro;

      barra.querySelectorAll("[data-filtro]").forEach(function (b) {
        var ligado = b === botao;
        b.classList.toggle("is-ativo", ligado);
        b.setAttribute("aria-pressed", String(ligado));
      });

      /* O filtro casa por categoria ou por peso, entao cada pagina de
         marca escolhe o corte que faz sentido para ela. */
      var visiveis = 0;
      document.querySelectorAll(".produto").forEach(function (cartao) {
        var mostra = alvoCategoria === "todos" ||
                     cartao.dataset.categoria === alvoCategoria ||
                     cartao.dataset.peso === alvoCategoria;
        cartao.hidden = !mostra;
        if (mostra) visiveis++;
      });

      atualizarContagem(visiveis);
    });
  }

  /* ---------- Gaveta da sacola ---------- */

  function montarPainel() {
    var raiz = elemento("div", "sacola");
    raiz.id = "sacola";
    raiz.hidden = true;

    var fundo = elemento("div", "sacola__fundo");
    fundo.dataset.fechar = "";

    var caixa = elemento("aside", "sacola__painel");
    caixa.setAttribute("role", "dialog");
    caixa.setAttribute("aria-modal", "true");
    caixa.setAttribute("aria-label", "Sua sacola");

    var topo = elemento("header", "sacola__topo");
    var titulo = elemento("h2", "sacola__titulo");
    titulo.appendChild(document.createTextNode("Sua "));
    titulo.appendChild(elemento("em", null, "sacola"));

    var fechar = elemento("button", "sacola__fechar");
    fechar.type = "button";
    fechar.dataset.fechar = "";
    fechar.setAttribute("aria-label", "Fechar sacola");
    fechar.appendChild(svg("", ["M6 6 18 18", "M18 6 6 18"]));

    topo.appendChild(titulo);
    topo.appendChild(fechar);

    var lista = elemento("div", "sacola__lista");
    lista.dataset.lista = "";

    var base = elemento("footer", "sacola__base");
    base.dataset.base = "";

    caixa.appendChild(topo);
    caixa.appendChild(lista);
    caixa.appendChild(base);

    raiz.appendChild(fundo);
    raiz.appendChild(caixa);
    document.body.appendChild(raiz);

    return raiz;
  }

  function linhaDeItem(item) {
    var produto = item.produto;
    var linha = elemento("div", "item");

    if (produto.img) {
      var foto = document.createElement("img");
      foto.className = "item__foto";
      foto.src = produto.img;
      foto.alt = "";
      linha.appendChild(foto);
    }

    var info = elemento("div", "item__info");
    info.appendChild(elemento("p", "item__nome", produto.nome));
    info.appendChild(elemento("p", "item__sabor", produto.sabor + " · " + produto.peso));
    info.appendChild(elemento("p", "item__preco", emReais(item.subtotal)));

    var contador = elemento("div", "item__qtd");

    var menos = elemento("button", "item__passo", "−");
    menos.type = "button";
    menos.dataset.passo = produto.id;
    menos.dataset.delta = "-1";
    menos.setAttribute("aria-label", "Tirar uma unidade de " + produto.nome);

    var mais = elemento("button", "item__passo", "+");
    mais.type = "button";
    mais.dataset.passo = produto.id;
    mais.dataset.delta = "1";
    mais.setAttribute("aria-label", "Somar uma unidade de " + produto.nome);

    contador.appendChild(menos);
    contador.appendChild(elemento("span", "item__numero", String(item.qtd)));
    contador.appendChild(mais);

    linha.appendChild(info);
    linha.appendChild(contador);

    return linha;
  }

  function campo(rotulo, id, dica) {
    var embrulho = elemento("label", "campo");
    embrulho.setAttribute("for", id);
    embrulho.appendChild(elemento("span", "campo__rotulo", rotulo));

    var entrada = document.createElement("input");
    entrada.type = "text";
    entrada.id = id;
    entrada.className = "campo__entrada";
    entrada.placeholder = dica;
    entrada.autocomplete = "off";

    embrulho.appendChild(entrada);
    return embrulho;
  }

  function pintarSacola() {
    if (!painel) return;

    var lista = painel.querySelector("[data-lista]");
    var base = painel.querySelector("[data-base]");
    var conteudo = itens();

    /* Guarda o que o cliente ja digitou antes de redesenhar. */
    var nomeAntes = painel.querySelector("#sacolaNome");
    var entregaAntes = painel.querySelector("#sacolaEntrega");
    var guardado = {
      nome: nomeAntes ? nomeAntes.value : "",
      entrega: entregaAntes ? entregaAntes.value : ""
    };

    lista.textContent = "";
    base.textContent = "";

    if (conteudo.length === 0) {
      var vazio = elemento("div", "sacola__vazio");
      vazio.appendChild(elemento("p", null, "Sua sacola está vazia."));
      vazio.appendChild(elemento("p", "sacola__dica", "Escolha os produtos e eles aparecem aqui."));
      lista.appendChild(vazio);
      return;
    }

    conteudo.forEach(function (item) {
      lista.appendChild(linhaDeItem(item));
    });

    base.appendChild(campo("Seu nome", "sacolaNome", "Como a Soul te chama"));
    base.appendChild(campo("Entrega ou retirada", "sacolaEntrega", "Bairro, ou retiro na loja"));

    var total = elemento("div", "sacola__total");
    total.appendChild(elemento("span", null, "Total"));
    total.appendChild(elemento("strong", null, emReais(totalEmCentavos())));
    base.appendChild(total);

    var enviar = elemento("button", "sacola__enviar", "Enviar pedido no WhatsApp");
    enviar.type = "button";
    enviar.dataset.enviar = "";
    base.appendChild(enviar);

    base.appendChild(elemento(
      "p",
      "sacola__nota",
      "O pedido é fechado na conversa do WhatsApp. O site não cobra nada."
    ));

    painel.querySelector("#sacolaNome").value = guardado.nome;
    painel.querySelector("#sacolaEntrega").value = guardado.entrega;
  }

  function abrirSacola(abrir) {
    if (!painel) return;

    painel.hidden = false;
    /* Forca um reflow para a transicao partir do estado fechado.
       Mais confiavel do que esperar um quadro de animacao. */
    void painel.offsetWidth;
    painel.classList.toggle("is-aberta", abrir);

    document.body.style.overflow = abrir ? "hidden" : "";

    if (abrir) {
      var fechar = painel.querySelector(".sacola__fechar");
      if (fechar) fechar.focus();
    } else {
      window.setTimeout(function () {
        if (!painel.classList.contains("is-aberta")) painel.hidden = true;
      }, 400);
    }
  }

  /* ---------- Envio para o WhatsApp ---------- */

  function montarMensagem() {
    var linhas = ["*Pedido " + LOJA.nome + "*", ""];

    itens().forEach(function (item) {
      var p = item.produto;
      linhas.push(
        "• " + item.qtd + "x " + p.nome + " " + p.sabor +
        " (" + p.peso + ")  " + emReais(item.subtotal)
      );
    });

    linhas.push("");
    linhas.push("*Total: " + emReais(totalEmCentavos()) + "*");

    var nome = painel.querySelector("#sacolaNome");
    var entrega = painel.querySelector("#sacolaEntrega");

    if (nome && nome.value.trim()) linhas.push("", "Nome: " + nome.value.trim());
    if (entrega && entrega.value.trim()) linhas.push("Entrega: " + entrega.value.trim());

    return linhas.join("\n");
  }

  function enviarPedido() {
    if (itens().length === 0) return;

    if (totalEmCentavos() < LOJA.pedidoMinimo) {
      window.alert("O pedido mínimo é " + emReais(LOJA.pedidoMinimo) + ".");
      return;
    }

    var endereco = "https://api.whatsapp.com/send?phone=" + LOJA.whatsapp +
                   "&text=" + encodeURIComponent(montarMensagem());

    /* O WhatsApp corta mensagens muito longas na propria URL. */
    if (endereco.length > 3500) {
      window.alert("O pedido ficou grande demais para uma mensagem só. Divida em dois envios.");
      return;
    }

    window.open(endereco, "_blank", "noopener");
  }

  /* ---------- Ligacoes ---------- */

  /* Atalho vindo da pagina inicial: bold.html#whey ja abre filtrado. */
  function aplicarAtalhoDoEndereco() {
    var pedido = decodeURIComponent(window.location.hash.replace("#", "")).trim();
    if (!pedido) return;

    var simplificar = function (texto) {
      return texto.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
    };

    var alvo = simplificar(pedido);
    var achado = null;
    document.querySelectorAll("[data-filtro]").forEach(function (botao) {
      if (!achado && simplificar(botao.dataset.filtro) === alvo) achado = botao;
    });
    if (achado) achado.click();
  }

  document.querySelectorAll("[data-vitrine]").forEach(montarVitrine);
  montarFiltros();
  ligarFiltros();
  aplicarAtalhoDoEndereco();

  painel = montarPainel();
  pintarSacola();
  pintarContador();

  var botaoSacola = document.getElementById("abrirCarrinho");
  if (botaoSacola) {
    botaoSacola.addEventListener("click", function () { abrirSacola(true); });
  }

  painel.addEventListener("click", function (evento) {
    if (evento.target.closest("[data-fechar]")) abrirSacola(false);
    if (evento.target.closest("[data-enviar]")) enviarPedido();

    var passo = evento.target.closest("[data-passo]");
    if (passo) adicionar(passo.dataset.passo, parseInt(passo.dataset.delta, 10));
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && painel.classList.contains("is-aberta")) {
      abrirSacola(false);
    }
  });

  document.addEventListener("click", function (evento) {
    var botao = evento.target.closest(".produto__add");
    if (!botao) return;

    adicionar(botao.dataset.produto, 1);

    /* Retorno visual curto, para o cliente ver que entrou. */
    botao.classList.add("is-feito");
    botao.textContent = "Na sacola";
    window.setTimeout(function () {
      botao.classList.remove("is-feito");
      botao.textContent = "Adicionar";
    }, 1400);
  });
})();
