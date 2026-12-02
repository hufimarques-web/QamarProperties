// Localidades da Região de Aveiro para as páginas de SEO local
// (/vender-casa/[slug] e /comprar-casa/[slug]).
// Cada uma tem texto próprio, para as páginas não serem iguais entre si.
// Factos gerais e conhecidos; nada de preços inventados.

export const LOCAIS = [
  // ── Concelhos da Região de Aveiro ──
  {
    slug: "aveiro",
    nome: "Aveiro",
    tipo: "concelho",
    intro:
      "Capital de distrito, cidade universitária e centro da Região de Aveiro. Os canais, a Ria e a ligação rápida pela A1, A25 e A17 mantêm a procura alta durante todo o ano.",
    destaques: [
      "Centro histórico, canais e Ria de Aveiro",
      "Universidade de Aveiro e procura constante de arrendamento",
      "Estação na Linha do Norte e acesso à A1, A25 e A17",
      "Praias da Barra e da Costa Nova a poucos minutos",
    ],
    casas: "Apartamentos T1 a T3 no centro e em Esgueira, Aradas e Santa Joana; moradias em Oliveirinha, Eixo, Requeixo e Cacia.",
    perto: ["ilhavo", "esgueira", "aradas", "gloria-e-vera-cruz", "albergaria-a-velha", "vagos"],
  },
  {
    slug: "ilhavo",
    nome: "Ílhavo",
    tipo: "concelho",
    intro:
      "Concelho ligado ao mar e à Ria, com a Gafanha da Nazaré, o Porto de Aveiro e as praias da Barra e da Costa Nova. Muito procurado por famílias e para segunda habitação.",
    destaques: [
      "Praia da Barra e Costa Nova, com os palheiros às riscas",
      "Museu Marítimo de Ílhavo e Vista Alegre",
      "Gafanha da Nazaré e o Porto de Aveiro",
      "A poucos minutos do centro de Aveiro pela A25",
    ],
    casas: "Apartamentos junto à praia e na Gafanha da Nazaré; moradias em Ílhavo e nas Gafanhas.",
    perto: ["aveiro", "vagos", "gloria-e-vera-cruz", "sao-jacinto"],
  },
  {
    slug: "agueda",
    nome: "Águeda",
    tipo: "concelho",
    intro:
      "Cidade do rio Águeda, com forte tecido industrial e boa ligação a Aveiro e Coimbra. Conhecida pelo Umbrella Sky Project e pela Pateira de Fermentelos.",
    destaques: [
      "Rio Águeda e Pateira de Fermentelos",
      "Indústria e emprego local fortes",
      "Ligação à A1 e à A25",
      "Moradias com terreno a preços mais baixos do que em Aveiro",
    ],
    casas: "Moradias com terreno e apartamentos no centro da cidade.",
    perto: ["aveiro", "oliveira-do-bairro", "albergaria-a-velha", "anadia", "sever-do-vouga"],
  },
  {
    slug: "albergaria-a-velha",
    nome: "Albergaria-a-Velha",
    tipo: "concelho",
    intro:
      "No cruzamento da A1 com a A25, a meio caminho entre Aveiro e o interior. Zona industrial ativa e muita procura de quem trabalha em Aveiro e prefere mais espaço.",
    destaques: [
      "Nó da A1 com a A25",
      "Zona industrial e emprego",
      "Rio Caima e paisagem rural",
      "Cerca de 20 minutos de Aveiro",
    ],
    casas: "Moradias isoladas e geminadas, e apartamentos no centro.",
    perto: ["aveiro", "estarreja", "agueda", "sever-do-vouga"],
  },
  {
    slug: "anadia",
    nome: "Anadia",
    tipo: "concelho",
    intro:
      "Coração da Bairrada, terra de espumante, das termas da Curia e do Velódromo Nacional, em Sangalhos. Muito procurado para moradias e quintas.",
    destaques: [
      "Bairrada: vinho, espumante e leitão",
      "Termas da Curia",
      "Velódromo Nacional, em Sangalhos",
      "Acesso à A1 e ao IC2",
    ],
    casas: "Moradias, quintas e casas de campo; apartamentos no centro de Anadia.",
    perto: ["oliveira-do-bairro", "agueda"],
  },
  {
    slug: "estarreja",
    nome: "Estarreja",
    tipo: "concelho",
    intro:
      "Entre a Ria e a Linha do Norte, com a Bioria de Salreu e uma das maiores zonas industriais do país. Boa ligação ao Porto e a Aveiro.",
    destaques: [
      "Bioria e percursos junto à Ria",
      "Estação na Linha do Norte",
      "Polo industrial com muito emprego",
      "Perto da A1 e da A29",
    ],
    casas: "Moradias com terreno e apartamentos no centro de Estarreja.",
    perto: ["murtosa", "albergaria-a-velha", "ovar", "aveiro"],
  },
  {
    slug: "murtosa",
    nome: "Murtosa",
    tipo: "concelho",
    intro:
      "Concelho da Ria e dos moliceiros, com a praia da Torreira entre o mar e a laguna. Procura forte para segunda habitação e para viver junto à água.",
    destaques: [
      "Praia da Torreira, entre o mar e a Ria",
      "Tradição dos moliceiros",
      "Ligação por barco a São Jacinto",
      "Ambiente calmo, a 30 minutos de Aveiro",
    ],
    casas: "Moradias e apartamentos de praia na Torreira; casas térreas e moradias no Bunheiro e na Murtosa.",
    perto: ["estarreja", "ovar", "sao-jacinto"],
  },
  {
    slug: "oliveira-do-bairro",
    nome: "Oliveira do Bairro",
    tipo: "concelho",
    intro:
      "Na Bairrada, a sul de Aveiro, com ligação à A1 e à Linha do Norte. Atrai famílias que procuram moradia a preço mais acessível perto de Aveiro.",
    destaques: [
      "Bairrada e tradição vinícola",
      "Estação de comboio e acesso à A1",
      "Oiã e Bustos, zonas residenciais calmas",
      "Cerca de 20 minutos de Aveiro",
    ],
    casas: "Sobretudo moradias; alguns apartamentos no centro de Oliveira do Bairro.",
    perto: ["aveiro", "agueda", "anadia", "vagos"],
  },
  {
    slug: "ovar",
    nome: "Ovar",
    tipo: "concelho",
    intro:
      "Cidade do azulejo e do Carnaval, com as praias do Furadouro, Cortegaça e Esmoriz. A Linha do Norte e a A29 deixam o Porto muito perto.",
    destaques: [
      "Praias do Furadouro, Cortegaça e Esmoriz",
      "Cidade-museu do azulejo e Carnaval de Ovar",
      "Linha do Norte e A29 para o Porto",
      "Ria de Aveiro a sul",
    ],
    casas: "Apartamentos na cidade e junto à praia; moradias em Esmoriz, Cortegaça e Válega.",
    perto: ["estarreja", "murtosa"],
  },
  {
    slug: "sever-do-vouga",
    nome: "Sever do Vouga",
    tipo: "concelho",
    intro:
      "Vale do Vouga, capital do mirtilo, com a Ecopista do Vouga e a Cascata da Cabreia. Para quem quer natureza a meia hora de Aveiro.",
    destaques: [
      "Rio Vouga e Ecopista do Vouga",
      "Cascata da Cabreia",
      "Capital do mirtilo",
      "Acesso pela A25",
    ],
    casas: "Moradias com terreno, casas de campo e quintas.",
    perto: ["albergaria-a-velha", "agueda"],
  },
  {
    slug: "vagos",
    nome: "Vagos",
    tipo: "concelho",
    intro:
      "Entre a Ria e o mar, com as praias da Vagueira e do Areão. Muito procurado por famílias e para casas de férias, com a A17 a ligar a Aveiro.",
    destaques: [
      "Praias da Vagueira e do Areão",
      "Mata Nacional e Ria de Aveiro",
      "Acesso pela A17",
      "Moradias novas a preço competitivo",
    ],
    casas: "Moradias e apartamentos de praia na Vagueira; moradias em Vagos e na Gafanha da Boa Hora.",
    perto: ["ilhavo", "aveiro", "oliveira-do-bairro"],
  },

  // ── Freguesias do concelho de Aveiro ──
  {
    slug: "gloria-e-vera-cruz",
    nome: "Glória e Vera Cruz",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro:
      "O centro de Aveiro: canais, Rossio, Beira-Mar, a estação e a Avenida. É onde a procura de apartamentos é maior e as casas se vendem mais depressa.",
    destaques: [
      "Canais, Rossio e bairro da Beira-Mar",
      "Estação de comboio e comércio de rua",
      "Perto da Universidade de Aveiro",
      "Procura forte para habitação e arrendamento",
    ],
    casas: "Apartamentos T0 a T3, prédios reabilitados e casas antigas no centro histórico.",
    perto: ["aveiro", "esgueira", "aradas", "santa-joana", "sao-bernardo"],
  },
  {
    slug: "esgueira",
    nome: "Esgueira",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro:
      "Uma das maiores freguesias de Aveiro, a norte do centro, com zonas residenciais consolidadas e acesso rápido à A25.",
    destaques: [
      "A poucos minutos do centro",
      "Escolas, serviços e comércio",
      "Acesso rápido à A25",
      "Prédios recentes e moradias",
    ],
    casas: "Apartamentos T2 e T3 em prédios recentes e moradias.",
    perto: ["gloria-e-vera-cruz", "cacia", "santa-joana", "aveiro"],
  },
  {
    slug: "aradas",
    nome: "Aradas",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro:
      "A sul do centro, junto à Universidade de Aveiro e à Quinta do Picado. Muito procurada por famílias e por quem trabalha ou estuda na Universidade.",
    destaques: [
      "Perto da Universidade de Aveiro",
      "Zonas residenciais recentes",
      "Acesso à A25 e à A17",
      "Quinta do Picado",
    ],
    casas: "Apartamentos recentes e moradias em banda e isoladas.",
    perto: ["gloria-e-vera-cruz", "sao-bernardo", "oliveirinha", "ilhavo"],
  },
  {
    slug: "santa-joana",
    nome: "Santa Joana",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "Freguesia residencial a leste do centro, com escolas, serviços e boa ligação às vias de saída da cidade.",
    destaques: ["Zona residencial a leste do centro", "Escolas e serviços", "Ligação às saídas da cidade", "Ambiente calmo"],
    casas: "Apartamentos T2 e T3 e moradias.",
    perto: ["gloria-e-vera-cruz", "esgueira", "sao-bernardo"],
  },
  {
    slug: "sao-bernardo",
    nome: "São Bernardo",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "Freguesia residencial a sudeste do centro, com moradias e prédios baixos, a poucos minutos da Universidade.",
    destaques: ["Moradias e prédios baixos", "Perto da Universidade", "A poucos minutos do centro", "Ambiente de bairro"],
    casas: "Moradias e apartamentos em prédios de poucos pisos.",
    perto: ["aradas", "santa-joana", "oliveirinha", "gloria-e-vera-cruz"],
  },
  {
    slug: "oliveirinha",
    nome: "Oliveirinha",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro:
      "A sul de Aveiro, com moradias, espaço e jardim, a cerca de 8 minutos do centro e a 2 minutos do nó da A17 com a A25. Aqui vendemos o Domaine XXV, três moradias T3 novas.",
    destaques: [
      "Moradias com jardim a minutos do centro",
      "Nó da A17 com a A25 muito perto",
      "Ambiente calmo e residencial",
      "Projeto Domaine XXV: moradias T3 novas",
    ],
    casas: "Moradias isoladas e geminadas com jardim, e construção nova.",
    perto: ["aradas", "sao-bernardo", "requeixo-nossa-senhora-de-fatima-e-nariz", "aveiro"],
    projeto: "/projetos/domaine-xxv-oliveirinha",
  },
  {
    slug: "cacia",
    nome: "Cacia",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "A norte de Aveiro, junto ao Vouga, com estação de comboio e uma zona industrial importante. Boa alternativa ao centro com mais espaço.",
    destaques: ["Estação na Linha do Norte", "Zona industrial e emprego", "Rio Vouga", "Moradias a preço mais acessível"],
    casas: "Moradias e alguns apartamentos.",
    perto: ["esgueira", "eixo-e-eirol", "aveiro", "estarreja"],
  },
  {
    slug: "eixo-e-eirol",
    nome: "Eixo e Eirol",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "A leste de Aveiro, junto ao Vouga, com ambiente rural e moradias com terreno, a cerca de 15 minutos do centro.",
    destaques: ["Ambiente rural perto da cidade", "Rio Vouga", "Moradias com terreno", "Acesso à A25"],
    casas: "Moradias com terreno e casas tradicionais.",
    perto: ["cacia", "requeixo-nossa-senhora-de-fatima-e-nariz", "aveiro"],
  },
  {
    slug: "requeixo-nossa-senhora-de-fatima-e-nariz",
    nome: "Requeixo, Nossa Senhora de Fátima e Nariz",
    nomeCurto: "Requeixo, Fátima e Nariz",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "No sudeste do concelho, junto à Pateira de Fermentelos, com paisagem rural e moradias com terreno.",
    destaques: ["Pateira de Fermentelos", "Paisagem rural", "Moradias com terreno", "A cerca de 15 minutos do centro"],
    casas: "Moradias, quintas e casas tradicionais.",
    perto: ["oliveirinha", "eixo-e-eirol", "agueda"],
  },
  {
    slug: "sao-jacinto",
    nome: "São Jacinto",
    tipo: "freguesia",
    concelho: "Aveiro",
    intro: "Península entre o mar e a Ria, com a Reserva Natural das Dunas de São Jacinto e ligação de barco ao Forte da Barra.",
    destaques: ["Reserva Natural das Dunas de São Jacinto", "Praia e Ria", "Ligação de barco ao Forte da Barra", "Segunda habitação"],
    casas: "Moradias e casas de praia.",
    perto: ["murtosa", "ilhavo", "aveiro"],
  },
];

export const CONCELHOS = LOCAIS.filter((l) => l.tipo === "concelho");
export const FREGUESIAS = LOCAIS.filter((l) => l.tipo === "freguesia");
export const getLocal = (slug) => LOCAIS.find((l) => l.slug === slug);
export const nomeCurto = (l) => l.nomeCurto || l.nome;
// "em Aveiro", "em Ílhavo"... (todas as localidades usam "em")
export const emLocal = (l) => `em ${nomeCurto(l)}`;
