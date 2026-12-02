import { SITE } from "./site";

// Textos das páginas legais. Os campos "[a preencher]" vêm de lib/site.js:
// preencher lá a denominação social, o NIPC e a licença AMI.
const fill = (v) => v || "[a preencher]";
export const LEGAL_UPDATED = "2 de dezembro de 2026";

export const INFO_LEGAL = {
  title: "Informação legal",
  intro: "Quem somos, como nos contactar e onde reclamar. Informação prestada ao abrigo do Decreto-Lei n.º 7/2004 (comércio eletrónico) e da Lei n.º 24/96 (defesa do consumidor).",
  sections: [
    {
      h: "Identificação",
      list: [
        `Marca: ${SITE.name}`,
        `Denominação social: ${fill(SITE.legalName)}`,
        `NIPC: ${fill(SITE.nif)}`,
        `Licença AMI (IMPIC): ${fill(SITE.ami)}`,
        `Morada: ${SITE.addressDisplay}`,
      ],
    },
    {
      h: "Contactos",
      list: [`Email: ${SITE.email}`, `Telefone: ${SITE.phoneDisplay} (chamada para rede móvel nacional)`, "WhatsApp: no mesmo número"],
    },
    {
      h: "Livro de Reclamações",
      p: [
        "Dispomos de Livro de Reclamações físico e eletrónico. Pode apresentar a sua reclamação em www.livroreclamacoes.pt, nos termos do Decreto-Lei n.º 156/2005.",
      ],
    },
    {
      h: "Resolução alternativa de litígios",
      p: ["Em caso de litígio de consumo, pode recorrer a uma entidade de resolução alternativa de litígios. Veja a página Resolução de litígios."],
    },
    {
      h: "Propriedade intelectual",
      p: [
        "Os textos, a marca, o logótipo e o design deste site pertencem à Qamar Properties. As fotografias de terceiros são usadas ao abrigo das respetivas licenças. Não é permitida a reprodução sem autorização.",
      ],
    },
    {
      h: "Simuladores",
      p: [
        "Os simuladores de venda e de crédito dão estimativas com base nos dados introduzidos e em valores de mercado à data. Não são propostas nem substituem a informação do banco ou de um profissional.",
      ],
    },
  ],
};

export const PRIVACIDADE = {
  title: "Política de privacidade",
  intro: "Como tratamos os seus dados pessoais, ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD) e da Lei n.º 58/2019.",
  sections: [
    { h: "Responsável pelo tratamento", p: [`${SITE.name} (${fill(SITE.legalName)}, NIPC ${fill(SITE.nif)}), ${SITE.addressDisplay}. Contacto para questões de privacidade: ${SITE.email}.`] },
    {
      h: "Que dados recolhemos",
      list: [
        "Os que nos dá nos formulários: nome, telefone, email, zona, tipo de casa, valores pretendidos e dados de simulação.",
        "Os que trocamos por telefone, WhatsApp ou email ao longo do processo.",
        "Dados técnicos mínimos para o site funcionar (ver Política de cookies).",
      ],
    },
    {
      h: "Para que os usamos",
      list: [
        "Responder ao seu pedido e preparar o estudo de mercado ou a procura de casa (diligências pré-contratuais).",
        "Executar o contrato de venda ou de procura, incluindo visitas, propostas, CPCV e escritura.",
        "Cumprir obrigações legais, como a prevenção do branqueamento de capitais (Lei n.º 83/2017).",
        "Enviar novidades sobre casas, apenas se nos der consentimento.",
      ],
    },
    { h: "Com quem partilhamos", p: ["Só com quem precisa para o seu processo: parceiros de obras, intermediário de crédito, advogado, solicitador, engenheiro e entidades públicas quando a lei o exige. Não vendemos dados."] },
    { h: "Durante quanto tempo", p: ["Pelo tempo do processo e, depois, pelo prazo que a lei impõe (por exemplo, 7 anos para dados exigidos pela prevenção do branqueamento de capitais). Contactos sem processo aberto são apagados ao fim de 24 meses."] },
    {
      h: "Os seus direitos",
      p: [
        `Pode pedir acesso, retificação, apagamento, limitação, portabilidade ou opor-se ao tratamento, e retirar o consentimento a qualquer momento, por email para ${SITE.email}. Tem ainda o direito de reclamar à Comissão Nacional de Proteção de Dados (www.cnpd.pt).`,
      ],
    },
  ],
};

export const COOKIES = {
  title: "Política de cookies",
  intro: "O que guardamos no seu navegador e como pode escolher. Pode mudar as suas preferências a qualquer momento.",
  sections: [
    { h: "O que são cookies", p: ["Pequenos ficheiros ou registos guardados no navegador quando visita um site. Servem para o site funcionar e, com a sua autorização, para estatística ou marketing."] },
    {
      h: "Que cookies usamos",
      list: [
        "Essenciais (sempre ativos): guardar a sua escolha de cookies, não repetir a animação de entrada na mesma visita e manter os formulários a funcionar.",
        "Estatística (só com autorização): medição agregada de visitas. Neste momento não estão ativos.",
        "Marketing (só com autorização): campanhas noutros sites. Neste momento não estão ativos.",
      ],
    },
    { h: "Como gerir", p: ["Use o botão acima ou a ligação Preferências de cookies no rodapé. Também pode apagar os cookies nas definições do seu navegador."] },
  ],
};

export const LITIGIOS = {
  title: "Resolução de litígios",
  intro: "Em caso de litígio, o consumidor pode recorrer a uma entidade de resolução alternativa de litígios de consumo (Lei n.º 144/2015).",
  sections: [
    {
      h: "Entidades competentes",
      list: [
        "CNIACC — Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (www.cniacc.pt), com competência em todo o país.",
        "Lista completa das entidades, por região: Portal do Consumidor (www.consumidor.gov.pt).",
      ],
    },
    { h: "Antes disso", p: [`Fale connosco: ${SITE.email} ou ${SITE.phoneDisplay}. A maioria das questões resolve-se numa conversa.`] },
    { h: "Livro de Reclamações", p: ["Pode sempre reclamar no Livro de Reclamações eletrónico, em www.livroreclamacoes.pt."] },
  ],
};
