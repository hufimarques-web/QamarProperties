import { LOCAIS, getLocal, nomeCurto } from "./locais";
import { toolsFor, zonasFor, guiasFor, PARCEIROS } from "./related";

// Conteúdo das páginas /vender-casa/[local] e /comprar-casa/[local],
// montado a partir dos dados próprios de cada localidade.

export const INTENTS = {
  vender: { base: "/vender-casa", verbo: "Vender casa", hub: "Vender casa na Região de Aveiro" },
  comprar: { base: "/comprar-casa", verbo: "Comprar casa", hub: "Comprar casa na Região de Aveiro" },
};

const onde = (l) => (l.tipo === "freguesia" ? `${nomeCurto(l)}, ${l.concelho}` : nomeCurto(l));

export function zonaPage(intent, slug) {
  const l = getLocal(slug);
  if (!l) return null;
  const n = nomeCurto(l);
  const I = INTENTS[intent];
  const vender = intent === "vender";
  const title = vender ? `Vender casa em ${n} sem comissão` : `Comprar casa em ${n} antes dos portais`;
  const description = vender
    ? `Vender casa ou apartamento em ${onde(l)}? Combinamos quanto recebe. Estudo de mercado, relatório da casa, orçamentos de obra e mais de 3 propostas em 30 dias, sem comissão a somar.`
    : `Comprar casa ou apartamento em ${onde(l)}: casas antes dos portais, com relatório do estado da casa, orçamento de obra e crédito simulado. Sem custo para quem compra.`;
  const h1 = vender ? `Vender casa em ${n}` : `Comprar casa em ${n}`;
  const lead = vender
    ? `Combinamos consigo quanto recebe pela sua casa em ${n}. Mostramos-lhe o estudo de mercado, preparamos o relatório da casa e os orçamentos de obra, e trazemos mais de 3 propostas em 30 dias.`
    : `Casas em ${n} antes de chegarem aos portais, com o estado da casa, os orçamentos de obra e o crédito já simulado. Sem custo para si.`;
  const answer = vender
    ? `Para vender casa em ${n} com a Qamar Properties, combinamos consigo quanto recebe. Se vendermos por esse valor, não paga comissão. Incluímos estudo de mercado, relatório da casa, orçamentos de obra e dossier, e mais de 3 propostas em 30 dias.`
    : `Para comprar casa em ${n}, simule primeiro o crédito, entre na nossa base de compradores e receba, antes de cada visita, o relatório do estado da casa, os orçamentos de obra e os documentos. Quem compra não paga nada à Qamar.`;

  const sections = [
    {
      h: `${n}: a zona`,
      p: [l.intro, `Que casas encontra: ${l.casas}`],
      list: l.destaques,
    },
    vender
      ? {
          h: "O que entregamos com a sua casa",
          list: [
            "Estudo de mercado com vendas reais na zona, antes de definir o valor.",
            "Relatório do estado da casa: fiscalização feita por nós, com a reparação estimada.",
            "Orçamentos de obra, prontos se for preciso agir de imediato.",
            "Dossier completo: certidões, licenças, condomínio e pagamentos.",
            "Fotografia profissional, plantas e base de compradores qualificados.",
            "Acompanhamento de 3 meses a partir da escritura.",
          ],
        }
      : {
          h: "O que recebe antes de cada visita",
          list: [
            "Relatório do estado da casa, com o que está bem e o que pode dar problemas.",
            "Orçamento de obra de cada reparação ou remodelação.",
            "Cenários de crédito com a taxa de esforço e o capital necessário.",
            "Documentos da casa: certidão, caderneta, licença e condomínio.",
            "Visitas acompanhadas e propostas com data e validade.",
          ],
        },
    vender
      ? {
          h: "Como funciona",
          list: [
            "Pede o estudo de mercado (grátis e sem compromisso).",
            "Combinamos quanto recebe, já com os números à frente.",
            "Preparamos a casa: relatório, orçamentos, dossier e fotografia.",
            "Apresentamos a casa à base de compradores e abrimos a janela de propostas.",
            "Escritura: recebe o valor líquido combinado por escrito. Fica com todo o material.",
          ],
        }
      : {
          h: "Como funciona",
          list: [
            "Simula o crédito e diz-nos o que procura.",
            "Recebe as casas que encaixam, muitas antes dos portais.",
            "Visita com o relatório e os orçamentos já lidos.",
            "Faz proposta com data e validade; CPCV com condição de crédito.",
            "Escritura e 3 meses de acompanhamento a partir dela.",
          ],
        },
  ];
  if (l.projeto) {
    sections.push({
      h: "Projeto em venda nesta zona",
      p: ["Domaine XXV: três moradias T3 novas em Oliveirinha, com jardim e garagem, construídas pelo Grupo Freitas Renovações."],
      links: [
        { href: l.projeto, label: "Ver o projeto" },
        { href: "https://oliveirinha.verdemont.eu", label: "Site do Domaine XXV", external: true },
      ],
    });
  }

  const faqs = vender
    ? [
        { q: `Quanto tempo demora a vender casa em ${n}?`, a: `Depende do preço e da zona. Na Qamar, em 30 dias tem mais de 3 propostas de compradores com crédito já simulado. Fica com o estudo de mercado, o relatório, os orçamentos, o dossier e as fotografias.` },
        { q: `Quanto custa vender casa em ${n} com a Qamar?`, a: "Se vendermos pelo valor combinado, nada. A nossa remuneração é só o que conseguirmos acima desse valor, paga na escritura." },
        { q: `Quanto vale a minha casa em ${n}?`, a: "Depende da tipologia, do estado e das vendas recentes à volta. Pedimos-lhe os dados e enviamos o estudo de mercado, sem compromisso." },
        { q: `Que casas aceitam em ${n}?`, a: "Apartamentos e moradias com licença de habitação, na Região de Aveiro, até 400.000 €. Se não pudermos aceitar a sua, explicamos porquê." },
      ]
    : [
        { q: `Como comprar casa em ${n} antes de chegar aos portais?`, a: "Entre na nossa base de compradores com a simulação de crédito feita. Enviamos as casas que encaixam no que procura assim que entram, antes de serem anunciadas." },
        { q: "Pago alguma coisa à Qamar por comprar?", a: "Não. Somos pagos pelo vendedor, e dizemo-lo desde o primeiro contacto." },
        { q: `Que tipo de casas há em ${n}?`, a: l.casas },
        { q: "Quanto dinheiro preciso para comprar?", a: "Normalmente 10% de entrada mais IMT, Imposto do Selo, escritura e registos. O simulador de crédito mostra o total até à escritura." },
      ];

  const outro = vender ? "comprar" : "vender";
  const related = [
    { title: `${I.verbo} perto de ${n}`, links: zonasFor(intent, l.perto) },
    { title: "Ferramentas", links: toolsFor(intent) },
    {
      title: "Também lhe pode interessar",
      links: [
        { href: `${INTENTS[outro].base}/${l.slug}`, label: `${INTENTS[outro].verbo} em ${n}` },
        ...guiasFor(intent).slice(0, 3),
        ...(vender ? [] : PARCEIROS.slice(0, 1)),
      ],
    },
  ];
  return { l, n, title, description, h1, lead, answer, sections, faqs, related, base: I.base };
}

export const zonaSlugs = () => LOCAIS.map((l) => ({ local: l.slug }));
