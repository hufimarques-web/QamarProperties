// Dados do site usados no SEO. Atualizar quando houver domínio, AMI e morada.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://qamar.pt").replace(/\/$/, "");

export const SITE = {
  name: "Qamar Properties",
  shortDescription:
    "Parceiros imobiliários na Região de Aveiro: venda a sua casa com valor líquido (diz quanto quer receber, sem comissão a somar) ou compre com relatório da casa, orçamentos de obra e crédito simulado.",
  phone: "+351967708397",
  phoneDisplay: "+351 967 708 397",
  areaServed: ["Aveiro", "Ílhavo", "Esgueira", "Aradas", "Gafanha da Nazaré", "Região de Aveiro"],
  address: { locality: "Aveiro", region: "Aveiro", country: "Portugal" },
  addressDisplay: "Aveiro, Portugal",
  // TODO: preencher quando existirem (aparecem em /informacao-legal)
  legalName: "", // denominação social
  nif: "", // NIPC
  ami: "", // n.º de licença AMI
  email: "geral@qamar.pt",
  sameAs: [], // links de Instagram, Facebook, LinkedIn
};
