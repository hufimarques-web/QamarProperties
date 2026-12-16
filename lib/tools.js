// Ferramentas (/ferramentas/[slug]): textos, perguntas e palavras-chave.
// As calculadoras estão em components/tools/Tools.jsx.

export const TOOLS = [
  {
    slug: "simulador-venda-casa",
    nome: "Simulador de venda de casa",
    curto: "Quanto recebe na venda",
    title: "Simulador de venda de casa: quanto recebe ao vender",
    h1: "Quanto recebe ao vender a sua casa?",
    description:
      "Simule quanto recebe ao vender casa com o modelo habitual de comissão: negociação, comissão de 5% + IVA a 23%, despesas e obras. Grátis e sem registo.",
    lead: "Preço pedido menos negociação, comissão com IVA, despesas enquanto espera e preparação da casa. Veja o valor que fica realmente para si.",
    intent: "vender",
    img: "/ilustracoes/tool-venda.jpg",
    keywords: ["simulador venda casa", "quanto recebo ao vender casa", "valor líquido venda casa", "vender casa Aveiro"],
    sections: [
      {
        h: "Como se calcula",
        list: [
          "Preço de venda = preço pedido − negociação (em média 5% a 10%).",
          "Comissão = 5% do preço pedido + IVA a 23% (numa casa de 200.000 €: 12.300 €).",
          "Despesas enquanto a casa está à venda: IMI, condomínio, prestação, água e luz.",
          "Preparação: pequenas obras, limpeza e certificado energético.",
        ],
      },
      {
        h: "Como trabalhamos na Qamar",
        p: [
          "Combinamos consigo quanto recebe, depois de ver o estudo de mercado. Se vendermos por esse valor, não paga comissão: a nossa remuneração é só o que conseguirmos acima. Mais de 3 propostas em 30 dias, com relatório da casa, orçamentos de obra e dossier completo incluídos.",
        ],
      },
    ],
    faqs: [
      { q: "Quanto custa vender uma casa em Portugal?", a: "No modelo habitual, a comissão ronda 5% do preço mais IVA a 23%. A isto somam-se a negociação, as despesas enquanto a casa está à venda, a preparação e, se houver ganho, o imposto sobre mais-valias." },
      { q: "A comissão é calculada sobre o preço pedido ou sobre o preço de venda?", a: "Depende do contrato de mediação. Neste simulador usamos sempre o preço pedido e IVA a 23%, o cenário mais comum e mais conservador." },
      { q: "Posso vender sem pagar comissão?", a: "Sim. Com a Qamar combinamos consigo o valor que recebe; se vendermos exatamente por esse valor, não paga comissão." },
    ],
  },
  {
    slug: "simulador-credito-habitacao",
    nome: "Simulador de crédito habitação",
    curto: "Crédito habitação",
    title: "Simulador de crédito habitação 2026: prestação e TAEG",
    h1: "Simulador de crédito habitação",
    description:
      "Calcule a prestação, a TAEG, o IMT, o Imposto do Selo, os seguros e o dinheiro de que precisa até à escritura, com as regras que o banco vai usar em 2026.",
    lead: "Prestação, TAEG, impostos, seguros, taxa de esforço com teste de subida de juros e o capital próprio de que precisa. Antes de visitar qualquer casa.",
    intent: "comprar",
    img: "/ilustracoes/tool-credito.jpg",
    keywords: ["simulador crédito habitação", "calcular prestação casa", "TAEG crédito habitação", "comprar casa Aveiro"],
    sections: [
      {
        h: "O que o simulador inclui",
        list: [
          "Prestação mensal com seguros de vida e multirriscos e Imposto do Selo sobre os juros.",
          "Taxa variável (Euribor + spread) ou taxa fixa.",
          "IMT, IMT Jovem e Imposto do Selo de 2026.",
          "Taxa de esforço testada com a subida de juros exigida pelo Banco de Portugal.",
          "Capital próprio necessário até à escritura, com a avaliação do banco a 100, 95 ou 90%.",
        ],
      },
      {
        h: "Regras do Banco de Portugal",
        p: [
          "A taxa de esforço não deve passar os 50% do rendimento líquido, mesmo com um aumento de juros simulado. O prazo máximo é de 40 anos até aos 30 anos de idade, 37 até aos 35 e 35 acima disso. O banco financia sobre o menor valor entre o preço e a avaliação.",
        ],
      },
    ],
    faqs: [
      { q: "Quanto posso pedir de crédito habitação?", a: "Depende do rendimento, da idade, dos outros créditos e da avaliação da casa. A regra principal é a taxa de esforço: a prestação de todos os créditos não deve passar 50% do rendimento líquido, mesmo com juros mais altos." },
      { q: "Quanto dinheiro preciso para comprar casa?", a: "Normalmente 10% de entrada, mais IMT, Imposto do Selo, escritura, registos e comissões bancárias. O simulador mostra o total até à escritura." },
      { q: "Taxa fixa ou variável?", a: "A fixa dá previsibilidade; a variável acompanha a Euribor. O simulador permite comparar as duas." },
    ],
  },
  {
    slug: "calculadora-comissao-imobiliaria",
    nome: "Calculadora de comissão imobiliária",
    curto: "Comissão imobiliária",
    title: "Calculadora de comissão imobiliária com IVA (5% + 23%)",
    h1: "Quanto custa a comissão da imobiliária?",
    description: "Calcule a comissão da imobiliária com IVA a 23%. Exemplo: casa de 200.000 € com 5% de comissão = 12.300 €. Veja como vender sem comissão em Aveiro.",
    lead: "Escreva o preço e a percentagem. Veja a comissão, o IVA e o que lhe fica.",
    intent: "vender",
    img: "/ilustracoes/tool-comissao.jpg",
    keywords: ["comissão imobiliária", "comissão imobiliária IVA", "quanto cobra uma imobiliária", "5% comissão imobiliária"],
    sections: [
      {
        h: "Como se calcula a comissão",
        list: [
          "Comissão = preço × percentagem acordada (normalmente 5%).",
          "IVA = comissão × 23%.",
          "Exemplo: 200.000 € × 5% = 10.000 €; + 2.300 € de IVA = 12.300 €.",
        ],
      },
    ],
    faqs: [
      { q: "Qual é a comissão normal de uma imobiliária em Portugal?", a: "O mais comum é 5% do preço, mais IVA a 23%, muitas vezes com um valor mínimo fixo." },
      { q: "A comissão da imobiliária tem IVA?", a: "Sim. A mediação imobiliária paga IVA à taxa normal de 23% no continente." },
      { q: "Quem paga a comissão, o vendedor ou o comprador?", a: "Normalmente o vendedor, que é quem assina o contrato de mediação." },
    ],
  },
  {
    slug: "calculadora-imt",
    nome: "Calculadora de IMT e Imposto do Selo",
    curto: "IMT e Imposto do Selo",
    title: "Calculadora de IMT 2026, IMT Jovem e Imposto do Selo",
    h1: "Calculadora de IMT e Imposto do Selo",
    description: "Calcule o IMT e o Imposto do Selo de 2026 na compra de casa: habitação própria, secundária e IMT Jovem até aos 35 anos. Tabelas do continente.",
    lead: "Os impostos que paga antes da escritura, com as tabelas de 2026.",
    intent: "comprar",
    img: "/ilustracoes/tool-imt.jpg",
    keywords: ["calculadora IMT", "IMT 2026", "IMT Jovem", "imposto do selo compra casa"],
    sections: [
      {
        h: "O que é o IMT",
        p: ["O Imposto Municipal sobre as Transmissões Onerosas de Imóveis paga-se antes da escritura, sobre o maior valor entre o preço e o valor patrimonial tributário. As taxas são progressivas e mais baixas para habitação própria e permanente."],
      },
      {
        h: "IMT Jovem",
        p: ["Até aos 35 anos, na compra da primeira habitação própria e permanente, há isenção total de IMT e Imposto do Selo até 330.539 € e isenção parcial até 660.982 € (valores de 2026)."],
      },
    ],
    faqs: [
      { q: "Quanto se paga de IMT numa casa de 200.000 €?", a: "Para habitação própria e permanente no continente, use a calculadora: o valor resulta da taxa do escalão menos a parcela a abater. Acresce 0,8% de Imposto do Selo (1.600 €)." },
      { q: "Quando se paga o IMT?", a: "Antes da escritura. O documento de cobrança é emitido no Portal das Finanças ou pelo notário/solicitador." },
      { q: "Quem tem direito ao IMT Jovem?", a: "Quem tem até 35 anos, compra a primeira habitação própria e permanente e não é dependente para efeitos de IRS." },
    ],
  },
  {
    slug: "calculadora-prestacao-credito",
    nome: "Calculadora de prestação do crédito",
    curto: "Prestação do crédito",
    title: "Calculadora de prestação do crédito habitação",
    h1: "Quanto vai pagar por mês?",
    description: "Calcule a prestação mensal do crédito habitação a partir do montante, do prazo e da taxa de juro. Veja também o total de juros pagos ao banco.",
    lead: "Montante, prazo e taxa. A prestação mensal e o total de juros, num segundo.",
    intent: "comprar",
    img: "/ilustracoes/tool-prestacao.jpg",
    keywords: ["calcular prestação crédito habitação", "prestação casa 200 mil", "simulador prestação"],
    sections: [{ h: "A fórmula", p: ["Prestação = montante × taxa mensal ÷ (1 − (1 + taxa mensal)^−número de meses). A taxa mensal é a TAN a dividir por 12."] }],
    faqs: [
      { q: "Quanto é a prestação de um crédito de 200.000 € a 40 anos?", a: "Com uma TAN de 3,9%, cerca de 820 € por mês só de capital e juros. Os seguros e o Imposto do Selo sobre os juros acrescem." },
      { q: "Qual é o prazo máximo do crédito habitação?", a: "Segundo o Banco de Portugal: 40 anos até aos 30 anos de idade, 37 anos entre os 30 e os 35, e 35 anos acima disso." },
    ],
  },
  {
    slug: "calculadora-taxa-de-esforco",
    nome: "Calculadora de taxa de esforço",
    curto: "Taxa de esforço",
    title: "Calculadora de taxa de esforço para crédito habitação",
    h1: "Calculadora de taxa de esforço",
    description: "Calcule a sua taxa de esforço e a prestação máxima que o banco aceita, com o limite de 50% do Banco de Portugal.",
    lead: "Quanto do seu rendimento vai para créditos, e até onde pode ir a prestação.",
    intent: "comprar",
    img: "/ilustracoes/tool-esforco.jpg",
    keywords: ["taxa de esforço", "calcular taxa de esforço", "taxa de esforço crédito habitação", "limite banco de portugal"],
    sections: [{ h: "Como se calcula", p: ["Taxa de esforço = soma das prestações de todos os créditos ÷ rendimento líquido mensal do agregado. O Banco de Portugal recomenda que não passe 50%, mesmo com uma subida de juros simulada."] }],
    faqs: [
      { q: "Qual é a taxa de esforço máxima?", a: "50% do rendimento líquido, segundo a recomendação macroprudencial do Banco de Portugal. Abaixo de 35% é considerado confortável." },
      { q: "Que rendimentos contam?", a: "O rendimento líquido de impostos e contribuições de todos os titulares, normalmente a média dos últimos 12 meses." },
    ],
  },
  {
    slug: "calculadora-mais-valias",
    nome: "Calculadora de mais-valias",
    curto: "Mais-valias",
    title: "Calculadora de mais-valias na venda de casa (IRS)",
    h1: "Quanto paga de mais-valias ao vender casa?",
    description: "Estime o imposto sobre a mais-valia na venda de casa: coeficiente de desvalorização, despesas, obras, reinvestimento em habitação própria e englobamento de 50%.",
    lead: "Venda, compra, coeficiente, despesas e reinvestimento. Uma estimativa do imposto, antes de decidir.",
    intent: "vender",
    img: "/ilustracoes/tool-maisvalias.jpg",
    keywords: ["mais-valias venda casa", "calcular mais-valias imóvel", "IRS venda casa", "reinvestimento habitação própria"],
    sections: [
      {
        h: "Como se calcula",
        list: [
          "Mais-valia = valor de venda − (valor de compra × coeficiente) − despesas e obras dos últimos 12 anos.",
          "Só 50% da mais-valia entra no IRS, à taxa do seu escalão (residentes).",
          "Se reinvestir em habitação própria e permanente, a parte reinvestida pode ficar excluída.",
        ],
      },
    ],
    faqs: [
      { q: "Paga-se mais-valias na venda da casa onde vivo?", a: "Paga-se sobre o ganho, mas se reinvestir o valor de venda noutra habitação própria e permanente nos prazos legais, a mais-valia pode ficar excluída." },
      { q: "Que despesas posso deduzir?", a: "IMT, Imposto do Selo, escritura e registos da compra, comissão da venda, certificado energético e obras de valorização com fatura feitas nos últimos 12 anos." },
    ],
  },
];

export const getTool = (slug) => TOOLS.find((t) => t.slug === slug);
