/* =========================================================
   Banco de produtos da Soul.

   Este arquivo e o unico que precisa ser editado no dia a dia.
   Cada marca nova entra aqui embaixo, no mesmo formato.

   Campos:
     id        texto unico, sem acento e sem espaco. Nao repetir.
     marca     nome da marca, usado para agrupar as paginas de marca.
     nome      nome da linha do produto, sem o sabor.
     sabor     sabor ou variante. Deixe "" quando nao houver.
     peso      peso ou volume da embalagem.
     categoria usada para os filtros da pagina da marca.
     preco     SEMPRE em centavos e numero inteiro. 15,68 vira 1568.
     img       caminho da foto dentro da pasta img.
     destaque  true coloca o produto na vitrine da pagina inicial.
     ativo     false esconde o produto do site sem precisar apagar.

   ATENCAO PRECOS: os valores abaixo sao referencia de mercado,
   levantados para montar o layout. A dona precisa revisar item por
   item e colocar o preco praticado na loja dela antes de publicar.

   ATENCAO FOTOS: as fotos em img/produtos/bold sao material da marca
   Bold. Antes de publicar, pedir o material oficial ao representante
   da Bold ou fotografar os produtos na loja.
   ========================================================= */

const LOJA = {
  nome: "Soul Produtos Naturais",
  cidade: "Presidente Prudente",
  whatsapp: "5518998215912",
  instagram: "https://www.instagram.com/soulprodutosnaturaispp/",
  pedidoMinimo: 0
};

/* Cada marca tem uma pagina propria. O cartao da pagina inicial e o
   cabecalho da pagina da marca leem daqui. */
const MARCAS = {
  Bold: {
    pagina: "bold.html",
    logo: "img/marcas/bold.svg",
    chamada: "mais proteína no seu dia",
    texto: "Barras, wafers e whey para quem quer proteína sem abrir mão do sabor.",
    cor: "#146e84"
  },
  "Dr. Peanut": {
    pagina: "drpeanut.html",
    logo: "img/marcas/drpeanut.svg",
    chamada: "pasta de amendoim de sobremesa",
    texto: "Potes de 250g e 600g, sem adição de açúcares e sem glúten.",
    cor: "#4a2c20"
  },
  "Max Titanium": {
    pagina: "maxtitanium.html",
    logo: "img/marcas/maxtitanium.svg",
    chamada: "treino, proteína e recuperação",
    texto: "Whey, creatina e pré-treino da linha própria da marca.",
    cor: "#1c1c1c"
  }
};

const CATALOGO = [

  /* ---------- Bold: Barras ---------- */
  { id: "barra-de-proteina-sabor-bombom-crocante-bold-40g", marca: "Bold", nome: "Barra de Proteína", sabor: "Bombom Crocante", peso: "40g", categoria: "Barras", preco: 1052, img: "img/produtos/bold/barra-de-proteina-sabor-bombom-crocante-bold-40g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-cookies-e-cream-bold-40g", marca: "Bold", nome: "Barra de Proteína", sabor: "Cookies & Cream", peso: "40g", categoria: "Barras", preco: 1052, img: "img/produtos/bold/barra-de-proteina-sabor-cookies-e-cream-bold-40g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-doce-de-leite-bold-40g", marca: "Bold", nome: "Barra de Proteína", sabor: "Doce de Leite", peso: "40g", categoria: "Barras", preco: 1052, img: "img/produtos/bold/barra-de-proteina-sabor-doce-de-leite-bold-40g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-pistache-bold-40g", marca: "Bold", nome: "Barra de Proteína", sabor: "Pistache", peso: "40g", categoria: "Barras", preco: 1052, img: "img/produtos/bold/barra-de-proteina-sabor-pistache-bold-40g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-bombom-crocante-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Bombom Crocante", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-bombom-crocante-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-cafe-e-doce-de-leite-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Café e Doce de Leite", peso: "60g", categoria: "Barras", preco: 1568, img: "img/produtos/bold/barra-de-proteina-sabor-cafe-e-doce-de-leite-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-cookies-cream-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Cookies & Cream", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-cookies-cream-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-cookies-black-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Cookies Black", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-cookies-black-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-doce-de-leite-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Doce de Leite", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-doce-de-leite-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-mousse-maracuja-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Mousse de Maracujá", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-mousse-maracuja-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-pistache-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Pistache", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-pistache-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-sabor-trufa-de-chocolate-bold-60g", marca: "Bold", nome: "Barra de Proteína", sabor: "Trufa de Chocolate", peso: "60g", categoria: "Barras", preco: 1578, img: "img/produtos/bold/barra-de-proteina-sabor-trufa-de-chocolate-bold-60g.jpg", destaque: false, ativo: true },
  { id: "barra-de-proteina-crunch-sabor-brigadeiro-bold-60g", marca: "Bold", nome: "Barra de Proteína Crunch", sabor: "Brigadeiro", peso: "60g", categoria: "Barras", preco: 1568, img: "img/produtos/bold/barra-de-proteina-crunch-sabor-brigadeiro-bold-60g.jpg", destaque: true , ativo: true },
  { id: "barra-de-proteina-crunch-sabor-cookies-e-cream-bold-60g", marca: "Bold", nome: "Barra de Proteína Crunch", sabor: "Cookies & Cream", peso: "60g", categoria: "Barras", preco: 1568, img: "img/produtos/bold/barra-de-proteina-crunch-sabor-cookies-e-cream-bold-60g.jpg", destaque: true , ativo: true },
  { id: "barra-de-proteina-crunch-sabor-morango-e-chantilly-bold-60g", marca: "Bold", nome: "Barra de Proteína Crunch", sabor: "Morango e Chantilly", peso: "60g", categoria: "Barras", preco: 1568, img: "img/produtos/bold/barra-de-proteina-crunch-sabor-morango-e-chantilly-bold-60g.jpg", destaque: true , ativo: true },
  { id: "barra-de-proteina-crunch-sabor-pistache-bold-60g", marca: "Bold", nome: "Barra de Proteína Crunch", sabor: "Pistache", peso: "60g", categoria: "Barras", preco: 1568, img: "img/produtos/bold/barra-de-proteina-crunch-sabor-pistache-bold-60g.jpg", destaque: true , ativo: true },
  { id: "barra-de-proteina-thin-sabor-bombom-de-coco-bold-40g", marca: "Bold", nome: "Barra de Proteína Thin", sabor: "Bombom de Coco", peso: "40g", categoria: "Barras", preco: 1059, img: "img/produtos/bold/barra-de-proteina-thin-sabor-bombom-de-coco-bold-40g.jpg", destaque: false, ativo: true },

  /* ---------- Bold: Snacks ---------- */
  { id: "wafer-proteico-avela-bold-40g", marca: "Bold", nome: "Wafer Proteico", sabor: "Avelã", peso: "40g", categoria: "Wafers", preco: 1021, img: "img/produtos/bold/wafer-proteico-avela-bold-40g.jpg", destaque: false, ativo: true },
  { id: "wafer-recheado-tube-sabor-avela-bold-40g", marca: "Bold", nome: "Wafer Recheado Tube", sabor: "Avelã", peso: "40g", categoria: "Wafers", preco: 1021, img: "img/produtos/bold/wafer-recheado-tube-sabor-avela-bold-40g.jpg", destaque: true , ativo: true },
  { id: "wafer-recheado-tube-sabor-pistache-bold-40g", marca: "Bold", nome: "Wafer Recheado Tube", sabor: "Pistache", peso: "40g", categoria: "Wafers", preco: 1005, img: "img/produtos/bold/wafer-recheado-tube-sabor-pistache-bold-40g.jpg", destaque: false, ativo: true },
  { id: "wafer-recheado-tube-sabor-speculoos-bold-40g", marca: "Bold", nome: "Wafer Recheado Tube", sabor: "Speculoos", peso: "40g", categoria: "Wafers", preco: 1005, img: "img/produtos/bold/wafer-recheado-tube-sabor-speculoos-bold-40g.jpg", destaque: false, ativo: true },
  { id: "wafer-recheado-tube-sabor-trufa-chocolate-bold-40g", marca: "Bold", nome: "Wafer Recheado Tube", sabor: "Trufa de Chocolate", peso: "40g", categoria: "Wafers", preco: 1021, img: "img/produtos/bold/wafer-recheado-tube-sabor-trufa-chocolate-bold-40g.jpg", destaque: false, ativo: true },

  /* ---------- Bold: Proteínas ---------- */
  { id: "whey-protein-chocolate-bold-450g", marca: "Bold", nome: "Whey Protein", sabor: "Chocolate ao Leite", peso: "450g", categoria: "Whey", preco: 14812, img: "img/produtos/bold/whey-protein-chocolate-bold-450g.jpg", destaque: true , ativo: true },
  { id: "whey-protein-cookies-cream-bold-450g", marca: "Bold", nome: "Whey Protein", sabor: "Cookies & Cream", peso: "450g", categoria: "Whey", preco: 14363, img: "img/produtos/bold/whey-protein-cookies-cream-bold-450g.jpg", destaque: true , ativo: true },
  { id: "whey-protein-doce-de-leite-bold-450g", marca: "Bold", nome: "Whey Protein", sabor: "Doce de Leite", peso: "450g", categoria: "Whey", preco: 14363, img: "img/produtos/bold/whey-protein-doce-de-leite-bold-450g.jpg", destaque: false, ativo: true },
  { id: "whey-protein-milkshake-baunilha-bold-450g", marca: "Bold", nome: "Whey Protein", sabor: "Milkshake de Baunilha", peso: "450g", categoria: "Whey", preco: 14363, img: "img/produtos/bold/whey-protein-milkshake-baunilha-bold-450g.jpg", destaque: true , ativo: true },
  { id: "whey-protein-morango-bold-450g", marca: "Bold", nome: "Whey Protein", sabor: "Mousse de Morango", peso: "450g", categoria: "Whey", preco: 14363, img: "img/produtos/bold/whey-protein-morango-bold-450g.jpg", destaque: false, ativo: true },
  { id: "whey-protein-chocolate-bold-30g", marca: "Bold", nome: "Whey Protein Sachê", sabor: "Chocolate ao Leite", peso: "30g", categoria: "Whey", preco: 974, img: "img/produtos/bold/whey-protein-chocolate-bold-30g.jpg", destaque: false, ativo: true },
  { id: "whey-protein-doce-de-leite-bold-30g", marca: "Bold", nome: "Whey Protein Sachê", sabor: "Doce de Leite", peso: "30g", categoria: "Whey", preco: 975, img: "img/produtos/bold/whey-protein-doce-de-leite-bold-30g.jpg", destaque: false, ativo: true },
  { id: "whey-protein-milkshake-baunilha-bold-30g", marca: "Bold", nome: "Whey Protein Sachê", sabor: "Milkshake de Baunilha", peso: "30g", categoria: "Whey", preco: 974, img: "img/produtos/bold/whey-protein-milkshake-baunilha-bold-30g.jpg", destaque: false, ativo: true },
  { id: "whey-protein-morango-bold-30g", marca: "Bold", nome: "Whey Protein Sachê", sabor: "Mousse de Morango", peso: "30g", categoria: "Whey", preco: 974, img: "img/produtos/bold/whey-protein-morango-bold-30g.jpg", destaque: false, ativo: true },
  /* ---------- Dr. Peanut: Pastas de amendoim ---------- */
  { id: "drp-pasta-avela-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Avelã", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-avela-250g.png", destaque: false, ativo: true },
  { id: "drp-pasta-bombom-italiano-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Bombom Italiano", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-bombom-italiano-250g.png", destaque: false, ativo: true },
  { id: "drp-pasta-brownie-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Brownie", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-brownie-250g.png", destaque: false, ativo: true },
  { id: "drp-pasta-cookies-e-cream-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Cookies & Cream", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-cookies-e-cream-250g.png", destaque: false, ativo: true },
  { id: "drp-pasta-doce-de-leite-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Doce de Leite", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-doce-de-leite-250g.png", destaque: false, ativo: true },
  { id: "drp-pasta-leite-em-po-250g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Leite em Pó", peso: "250g", categoria: "Pastas", preco: 2589, img: "img/produtos/drpeanut/pasta-leite-em-po-250g.jpg", destaque: false, ativo: true },
  { id: "drp-pasta-avela-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Avelã", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-avela-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-banoffee-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Banoffee", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-banoffee-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-beijinho-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Beijinho", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-beijinho-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-brownie-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Brownie", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-brownie-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-buenissimo-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Bueníssimo", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-buenissimo-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-chocolate-branco-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Chocolate Branco", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-chocolate-branco-600g.png", destaque: false, ativo: true },
  { id: "drp-pasta-cookies-e-cream-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Cookies & Cream", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-cookies-e-cream-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-doce-de-leite-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Doce de Leite", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-doce-de-leite-600g.png", destaque: true , ativo: true },
  { id: "drp-pasta-leite-em-po-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Leite em Pó", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-leite-em-po-600g.png", destaque: false, ativo: true },
  { id: "drp-pasta-pistache-600g", marca: "Dr. Peanut", nome: "Pasta de Amendoim", sabor: "Pistache", peso: "600g", categoria: "Pastas", preco: 5989, img: "img/produtos/drpeanut/pasta-pistache-600g.png", destaque: true , ativo: true },

  /* ---------- Max Titanium ---------- */
  { id: "mt-whey-pro-1kg", marca: "Max Titanium", nome: "Whey Pro", sabor: "Concentrado", peso: "1kg", categoria: "Whey", preco: 12620, img: "img/produtos/maxtitanium/mt-whey-pro-1kg.png", destaque: true , ativo: true },
  { id: "mt-whey-blend-900g", marca: "Max Titanium", nome: "Whey Blend", sabor: "Nova fórmula", peso: "900g", categoria: "Whey", preco: 7900, img: "img/produtos/maxtitanium/mt-whey-blend-900g.jpg", destaque: true , ativo: true },
  { id: "mt-100-whey-900g", marca: "Max Titanium", nome: "100% Whey", sabor: "Pote", peso: "900g", categoria: "Whey", preco: 21039, img: "img/produtos/maxtitanium/mt-100-whey-900g.png", destaque: true , ativo: true },
  { id: "mt-100-whey-refil-900g", marca: "Max Titanium", nome: "100% Whey", sabor: "Refil", peso: "900g", categoria: "Whey", preco: 19639, img: "img/produtos/maxtitanium/mt-100-whey-refil-900g.png", destaque: false, ativo: true },
  { id: "mt-top-whey-3w-sabor-900g", marca: "Max Titanium", nome: "Top Whey 3W", sabor: "Linha Sabor", peso: "900g", categoria: "Whey", preco: 18900, img: "img/produtos/maxtitanium/mt-top-whey-3w-sabor-900g.png", destaque: true , ativo: true },
  { id: "mt-top-whey-3w-performance-900g", marca: "Max Titanium", nome: "Top Whey 3W", sabor: "Linha Performance", peso: "900g", categoria: "Whey", preco: 27355, img: "img/produtos/maxtitanium/mt-top-whey-3w-performance-900g.png", destaque: false, ativo: true },
  { id: "mt-isowhey-900g", marca: "Max Titanium", nome: "IsoWhey", sabor: "Proteína isolada", peso: "900g", categoria: "Whey", preco: 32618, img: "img/produtos/maxtitanium/mt-isowhey-900g.jpg", destaque: true , ativo: true },
  { id: "mt-iso-clear-whey-405g", marca: "Max Titanium", nome: "Iso Clear Whey", sabor: "Isolado clear", peso: "405g", categoria: "Whey", preco: 18934, img: "img/produtos/maxtitanium/mt-iso-clear-whey-405g.jpg", destaque: false, ativo: true },
  { id: "mt-femini-whey-900g", marca: "Max Titanium", nome: "Femini Whey", sabor: "Linha feminina", peso: "900g", categoria: "Whey", preco: 13000, img: "img/produtos/maxtitanium/mt-femini-whey-900g.jpg", destaque: false, ativo: true },
  { id: "mt-creatina-500g", marca: "Max Titanium", nome: "Creatina", sabor: "Monohidratada", peso: "500g", categoria: "Creatina", preco: 8980, img: "img/produtos/maxtitanium/mt-creatina-500g.png", destaque: true , ativo: true },
  { id: "mt-creatina-300g", marca: "Max Titanium", nome: "Creatina", sabor: "Monohidratada", peso: "300g", categoria: "Creatina", preco: 5990, img: "img/produtos/maxtitanium/mt-creatina-300g.png", destaque: true , ativo: true },
  { id: "mt-creatina-150g", marca: "Max Titanium", nome: "Creatina", sabor: "Monohidratada", peso: "150g", categoria: "Creatina", preco: 3889, img: "img/produtos/maxtitanium/mt-creatina-150g.png", destaque: false, ativo: true },
  { id: "mt-creatina-7belo-300g", marca: "Max Titanium", nome: "Creatina", sabor: "Sabor 7Belo", peso: "300g", categoria: "Creatina", preco: 6617, img: "img/produtos/maxtitanium/mt-creatina-7belo-300g.jpg", destaque: false, ativo: true },
  { id: "mt-horus-300g", marca: "Max Titanium", nome: "Hórus", sabor: "Pré-treino", peso: "300g", categoria: "Pré-treino", preco: 8889, img: "img/produtos/maxtitanium/mt-horus-300g.png", destaque: true , ativo: true },
  { id: "mt-horus-150g", marca: "Max Titanium", nome: "Hórus", sabor: "Pré-treino", peso: "150g", categoria: "Pré-treino", preco: 4689, img: "img/produtos/maxtitanium/mt-horus-150g.png", destaque: false, ativo: true },
  { id: "mt-horus-elite-390g", marca: "Max Titanium", nome: "Hórus Elite", sabor: "400mg de cafeína", peso: "390g", categoria: "Pré-treino", preco: 13674, img: "img/produtos/maxtitanium/mt-horus-elite-390g.jpg", destaque: true , ativo: true },
  { id: "mt-egide-300g", marca: "Max Titanium", nome: "Égide", sabor: "Pré-treino", peso: "300g", categoria: "Pré-treino", preco: 10989, img: "img/produtos/maxtitanium/mt-egide-300g.png", destaque: false, ativo: true },
  { id: "mt-egide-150g", marca: "Max Titanium", nome: "Égide", sabor: "Pré-treino", peso: "150g", categoria: "Pré-treino", preco: 5789, img: "img/produtos/maxtitanium/mt-egide-150g.png", destaque: false, ativo: true }

];
