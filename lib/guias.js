// Guias (/guias/[slug]): respostas diretas às perguntas de quem vende e compra casa.
// Cada guia começa com a resposta curta (para o Google e para os assistentes de IA)
// e depois desenvolve. Datas para o Article do schema.org.

export const GUIAS = [
  {
    slug: "quanto-custa-vender-casa",
    title: "Quanto custa vender uma casa em Portugal em 2026",
    h1: "Quanto custa vender uma casa?",
    description: "Comissão de 5% + IVA, certificado energético, despesas, obras e mais-valias: todos os custos de vender casa em Portugal, com exemplos.",
    resposta:
      "Numa venda com imobiliária comum, os custos principais são a comissão (normalmente 5% do preço + IVA a 23%: 12.300 € numa casa de 200.000 €), o certificado energético, as despesas enquanto a casa está à venda e, se houver ganho, o IRS sobre a mais-valia.",
    data: "2026-12-02",
    intent: "vender",
    img: "/ilustracoes/porta-vender.jpg",
    tools: ["simulador-venda-casa", "calculadora-comissao-imobiliaria", "calculadora-mais-valias"],
    sections: [
      { h: "1. Comissão da imobiliária", p: ["É o maior custo: em regra 5% do preço, mais IVA a 23%. Numa casa de 200.000 €, 10.000 € de comissão e 2.300 € de IVA."] },
      { h: "2. Certificado energético", p: ["Obrigatório para anunciar e escriturar. O preço depende da tipologia e do técnico, e é válido 10 anos."] },
      { h: "3. Despesas enquanto vende", p: ["IMI, condomínio, prestação do crédito, água, luz e seguros continuam a correr. Uma venda que demora 12 meses custa muito mais do que uma que demora 2."] },
      { h: "4. Distrate do crédito", p: ["Se a casa tem hipoteca, o banco emite o distrate e pode cobrar comissão de reembolso antecipado (até 0,5% na taxa variável e 2% na fixa)."] },
      { h: "5. Mais-valias", p: ["Se vender por mais do que comprou (com correção do coeficiente e despesas), 50% do ganho entra no IRS. Reinvestir em habitação própria pode excluir a tributação."] },
      { h: "Como vender sem pagar comissão", p: ["Na Qamar diz-nos quanto quer receber. Se vendermos por esse valor, não paga comissão: ganhamos apenas o que conseguirmos acima. Estudo de mercado, relatório da casa, orçamentos de obra e dossier estão incluídos."] },
    ],
    faqs: [
      { q: "Quem paga o IMT na venda de uma casa?", a: "O comprador. O vendedor não paga IMT nem Imposto do Selo da compra." },
      { q: "O vendedor paga a escritura?", a: "Normalmente não. A escritura e os registos são pagos pelo comprador, salvo acordo diferente." },
    ],
  },
  {
    slug: "documentos-para-vender-casa",
    title: "Documentos para vender casa: a lista completa (2026)",
    h1: "Que documentos são precisos para vender casa?",
    description: "Caderneta predial, certidão permanente, licença de utilização, certificado energético, ficha técnica e declaração do condomínio: a lista completa para vender casa.",
    resposta:
      "Para vender casa precisa de: caderneta predial, certidão permanente do registo predial, certificado energético e, em apartamentos, a declaração de dívidas do condomínio. A licença de utilização e a ficha técnica deixaram de ser exigidas na escritura em 2024, mas o banco do comprador costuma pedi-las, por isso convém tê-las.",
    data: "2026-12-02",
    intent: "vender",
    img: "/ilustracoes/equipa-financeiro.jpg",
    tools: ["simulador-venda-casa"],
    sections: [
      {
        h: "A lista",
        list: [
          "Caderneta predial urbana (Portal das Finanças).",
          "Certidão permanente do registo predial (online, válida 6 meses).",
          "Certificado energético válido.",
          "Licença de utilização (desde 2024 não é exigida na escritura, mas o banco do comprador costuma pedi-la).",
          "Ficha técnica da habitação, para casas licenciadas a partir de 2004 (recomendada).",
          "Declaração do condomínio com as dívidas (ou a sua ausência), nos apartamentos.",
          "Documento de distrate, se houver crédito à habitação.",
          "Documentos de identificação e NIF dos vendedores.",
        ],
      },
      { h: "Quem trata disto na Qamar", p: ["A nossa equipa financeira e de processos, com o advogado e o solicitador parceiros. Tudo fica organizado no dossier da casa, que o comprador recebe antes de fazer proposta."] },
    ],
    faqs: [
      { q: "Posso vender uma casa sem licença de utilização?", a: "Desde 2024 a lei deixou de exigir a licença de utilização na escritura. Mas o banco do comprador costuma pedi-la para aprovar o crédito, e a falta dela afasta compradores. Convém regularizar ou, pelo menos, explicar a situação por escrito." },
      { q: "Quanto tempo demora a reunir os documentos?", a: "A maioria obtém-se online no próprio dia. O certificado energético e a declaração do condomínio podem levar alguns dias." },
    ],
  },
  {
    slug: "como-vender-casa-rapido",
    title: "Como vender casa rápido em Aveiro sem baixar o preço",
    h1: "Como vender casa rápido sem baixar o preço",
    description: "Preço certo com estudo de mercado, relatório da casa, orçamentos de obra, dossier completo e compradores qualificados: como vender casa em 60 dias em Aveiro.",
    resposta:
      "Uma casa vende-se depressa quando o preço vem de vendas reais (não de anúncios), o comprador recebe tudo por escrito antes da visita (estado da casa, orçamentos de obra, documentos) e as visitas são feitas a compradores com o crédito já simulado.",
    data: "2026-12-02",
    intent: "vender",
    img: "/ilustracoes/equipa-vendas.jpg",
    tools: ["simulador-venda-casa"],
    sections: [
      { h: "1. Preço com base em vendas reais", p: ["Os portais mostram preços pedidos, não preços de venda. O estudo de mercado compara casas semelhantes vendidas na mesma zona."] },
      { h: "2. Relatório da casa e orçamentos de obra", p: ["Fotografias e plantas toda a gente tem. Mostrar o estado da casa e quanto custa cada reparação tira as dúvidas que fazem o comprador hesitar ou negociar."] },
      { h: "3. Dossier completo desde o primeiro dia", p: ["Documentos, certidões, licenças e condomínio prontos evitam semanas de atraso entre a proposta e a escritura."] },
      { h: "4. Compradores qualificados e janela de propostas", p: ["Visitas só com crédito simulado. Com vários interessados, abrimos uma janela de propostas com data limite."] },
    ],
    faqs: [
      { q: "Quanto tempo demora a vender uma casa?", a: "Depende do preço e da zona. Na Qamar trabalhamos com um prazo de 60 dias: se não vendermos, saímos e fica com todo o material produzido." },
      { q: "Vale a pena fazer obras antes de vender?", a: "Só as que devolvem bem mais do que custam, como pintura e pequenas reparações. Para o resto, um orçamento de obra por escrito costuma valer mais do que a obra." },
    ],
  },
  {
    slug: "o-que-e-cpcv",
    title: "O que é o CPCV e como funciona o sinal",
    h1: "O que é o CPCV?",
    description: "Contrato-promessa de compra e venda: para que serve, o sinal, as condições de crédito, prazos e o que acontece se uma das partes desistir.",
    resposta:
      "O CPCV (contrato-promessa de compra e venda) é o contrato em que comprador e vendedor se comprometem a fazer a escritura numa data. O comprador entrega um sinal; se desistir, perde-o, e se o vendedor desistir, devolve o sinal em dobro.",
    data: "2026-12-02",
    intent: "comprar",
    img: "/ilustracoes/equipa-juridico.jpg",
    tools: ["simulador-credito-habitacao"],
    sections: [
      { h: "O que deve constar", list: ["Identificação das partes e da casa.", "Preço, sinal e reforços.", "Data limite para a escritura.", "Condição de aprovação do crédito, com prazo.", "Situação da casa: ónus, hipoteca, licenças."] },
      { h: "Sinal", p: ["O valor é negociado entre as partes. Se o comprador desistir sem motivo, perde o sinal; se for o vendedor, devolve-o em dobro (artigo 442.º do Código Civil)."] },
      { h: "Condição de crédito", p: ["Uma cláusula que devolve o sinal se o banco não aprovar o crédito até uma data protege o comprador."] },
    ],
    faqs: [
      { q: "O CPCV tem de ser feito no notário?", a: "Não é obrigatório. Para dar mais segurança às partes, as assinaturas são normalmente reconhecidas presencialmente por advogado, solicitador ou notário." },
      { q: "Paga-se imposto no CPCV?", a: "Em regra não. Se houver tradição da casa (entrega antes da escritura), pode haver lugar a IMT." },
    ],
  },
  {
    slug: "imt-como-calcular",
    title: "IMT 2026: como calcular, tabelas e IMT Jovem",
    h1: "Como calcular o IMT em 2026",
    description: "Tabelas de IMT de 2026, exemplos de cálculo, IMT Jovem até aos 35 anos e Imposto do Selo de 0,8% na compra de casa.",
    resposta:
      "O IMT calcula-se aplicando a taxa do escalão ao valor da casa (o maior entre o preço e o valor patrimonial) e subtraindo a parcela a abater. Na compra paga-se ainda 0,8% de Imposto do Selo. Até aos 35 anos, a primeira habitação própria tem isenção total até 330.539 €.",
    data: "2026-12-02",
    intent: "comprar",
    img: "/ilustracoes/equipa-financeiro.jpg",
    tools: ["calculadora-imt", "simulador-credito-habitacao"],
    sections: [
      { h: "Passo a passo", list: ["Use o maior valor entre o preço e o valor patrimonial tributário.", "Escolha a tabela: habitação própria e permanente ou secundária.", "Aplique a taxa do escalão e subtraia a parcela a abater.", "Some 0,8% de Imposto do Selo."] },
      { h: "IMT Jovem", p: ["Isenção total de IMT e Imposto do Selo até 330.539 € e parcial até 660.982 €, para quem tem até 35 anos e compra a primeira habitação própria e permanente."] },
    ],
    faqs: [{ q: "O IMT pode ser incluído no crédito?", a: "Normalmente não: o banco financia a casa, e os impostos pagam-se com capital próprio antes da escritura." }],
  },
  {
    slug: "taxa-de-esforco-credito-habitacao",
    title: "Taxa de esforço: quanto pode pedir ao banco",
    h1: "Taxa de esforço: quanto pode pedir ao banco?",
    description: "O que é a taxa de esforço, o limite de 50% do Banco de Portugal, o teste de subida de juros e como calcular a prestação máxima.",
    resposta:
      "A taxa de esforço é a percentagem do rendimento líquido que vai para prestações de crédito. O Banco de Portugal recomenda que não passe 50%, mesmo com uma subida de juros simulada. Abaixo de 35% é considerada confortável.",
    data: "2026-12-02",
    intent: "comprar",
    img: "/ilustracoes/equipa-juridico.jpg",
    tools: ["calculadora-taxa-de-esforco", "simulador-credito-habitacao"],
    sections: [
      { h: "Como o banco testa", p: ["Na taxa variável, o banco acrescenta uma subida de juros à taxa atual e verifica se a prestação continua abaixo dos 50%. É por isso que o valor aprovado é muitas vezes menor do que o esperado."] },
      { h: "Como baixar a taxa de esforço", list: ["Liquidar créditos pessoais ou de carro antes do pedido.", "Juntar um segundo titular.", "Aumentar a entrada.", "Escolher um prazo mais longo (dentro do limite pela idade)."] },
    ],
    faqs: [{ q: "Os cartões de crédito contam para a taxa de esforço?", a: "Sim. O banco considera o limite do cartão ou a prestação mínima, mesmo sem utilização." }],
  },
  {
    slug: "comprar-casa-em-aveiro",
    title: "Comprar casa em Aveiro: guia completo para 2026",
    h1: "Comprar casa em Aveiro: o guia completo",
    description: "Zonas de Aveiro, custos, crédito habitação, IMT, visitas e escritura: tudo o que precisa de saber para comprar casa em Aveiro e na Região de Aveiro.",
    resposta:
      "Para comprar casa em Aveiro: simule o crédito antes de visitar, escolha a zona (centro, Esgueira, Aradas, Oliveirinha ou concelhos vizinhos como Ílhavo e Vagos), peça o relatório do estado da casa e os documentos antes da proposta, e assine um CPCV com condição de crédito.",
    data: "2026-12-02",
    intent: "comprar",
    img: "/ilustracoes/porta-comprar.jpg",
    tools: ["simulador-credito-habitacao", "calculadora-imt", "calculadora-taxa-de-esforco"],
    sections: [
      { h: "1. Saiba quanto pode comprar", p: ["O banco avalia rendimento, idade, outros créditos e a casa. Simule antes de visitar, com a taxa de esforço e o dinheiro necessário até à escritura."] },
      { h: "2. Escolha a zona", p: ["O centro (Glória e Vera Cruz) e Esgueira têm mais apartamentos; Aradas e São Bernardo ficam perto da Universidade; Oliveirinha, Eixo e Cacia têm moradias com mais espaço; Ílhavo e Vagos estão junto à praia."] },
      { h: "3. Peça tudo por escrito", p: ["Relatório do estado da casa, orçamentos de obra, certidões, licença e declaração do condomínio. Na Qamar, o comprador recebe isto antes de fazer proposta, sem custo."] },
      { h: "4. CPCV e escritura", p: ["Sinal com condição de crédito aprovado, IMT e Imposto do Selo pagos antes da escritura, e acompanhamento durante 3 meses a partir da escritura."] },
    ],
    faqs: [{ q: "A Qamar cobra alguma coisa ao comprador?", a: "Não. Somos pagos pelo vendedor e dizemo-lo desde o início." }],
  },
];

export const getGuia = (slug) => GUIAS.find((g) => g.slug === slug);
