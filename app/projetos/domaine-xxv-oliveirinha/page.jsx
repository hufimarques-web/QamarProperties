import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, faqLd, pageMeta, abs, ORG_ID } from "@/lib/seo";
import { zonasFor, toolsFor } from "@/lib/related";

// Projeto em venda com a Qamar: Domaine XXV (Oliveirinha, Aveiro).
// Dados do site do projeto (oliveirinha.verdemont.eu) e do Grupo Freitas Renovações.
const PATH = "/projetos/domaine-xxv-oliveirinha";
const TITLE = "Domaine XXV: moradias T3 novas em Oliveirinha, Aveiro";
const DESC = "Três moradias T3 com jardim e garagem em Oliveirinha, a 8 minutos do centro de Aveiro. Construção do Grupo Freitas Renovações, venda em planta com a Qamar Properties.";
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH, keywords: ["moradia T3 Oliveirinha", "moradias novas Aveiro", "Domaine XXV", "comprar moradia Aveiro"] });

const crumbs = [
  { name: "Início", href: "/" },
  { name: "Comprar casa", href: "/comprar-casa" },
  { name: "Domaine XXV · Oliveirinha", href: PATH },
];

const faqs = [
  { q: "Onde fica o Domaine XXV?", a: "Na Rua Acácio Simões Vieira, em Oliveirinha (Aveiro), a cerca de 8 minutos do centro e a 2 minutos do nó da A17 com a A25." },
  { q: "Quem constrói as moradias?", a: "O Grupo Freitas Renovações, empresa de obras e remodelações de Aveiro com alvará IMPIC." },
  { q: "Como funciona a compra em planta?", a: "Com CPCV e sinal, e crédito habitação com libertação faseada pelo banco. Todos os detalhes estão no site do projeto." },
];

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd(faqs),
          {
            "@context": "https://schema.org",
            "@type": "Residence",
            name: "Domaine XXV",
            url: abs(PATH),
            description: DESC,
            address: { "@type": "PostalAddress", streetAddress: "Rua Acácio Simões Vieira", postalCode: "3810-843", addressLocality: "Oliveirinha, Aveiro", addressCountry: "PT" },
            sameAs: ["https://oliveirinha.verdemont.eu"],
            provider: { "@id": ORG_ID },
          },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow="Projeto · Oliveirinha, Aveiro"
        title="Domaine XXV"
        lead="Três moradias T3 com jardim, a 8 minutos do centro de Aveiro. Venda em planta com a Qamar Properties; construção do Grupo Freitas Renovações."
        img="/ilustracoes/projeto-domaine.jpg"
        imgAlt="Ilustração das três moradias T3 do Domaine XXV, com jardim e garagem"
        intent="comprar"
        sections={[
          {
            h: "As moradias",
            list: [
              "Moradia T3, com opção de T4 no rés-do-chão.",
              "Cerca de 146 m² de área útil, jardim privativo de cerca de 82 m² e garagem coberta.",
              "Suite, cozinha equipada, ar condicionado e bomba de calor.",
              "Caixilharia com corte térmico e vidro duplo.",
              "Fiscalização independente da obra.",
            ],
          },
          {
            h: "A localização",
            p: ["Oliveirinha é uma freguesia residencial a sul de Aveiro, com moradias e espaço, a poucos minutos do centro, da Universidade e das autoestradas A17 e A25."],
            links: [{ href: "/comprar-casa/oliveirinha", label: "Comprar casa em Oliveirinha" }],
          },
          {
            h: "Mais informação",
            p: ["Plantas, preços, disponibilidade e simulador de crédito estão no site do projeto. A construção está a cargo do Grupo Freitas Renovações."],
            links: [
              { href: "https://oliveirinha.verdemont.eu", label: "Site do Domaine XXV", external: true },
              { href: "https://grupofreitasrenovacoes.pt", label: "Grupo Freitas Renovações", external: true },
            ],
          },
        ]}
        faqs={faqs}
        related={[
          { title: "Ferramentas", links: toolsFor("comprar") },
          { title: "Comprar casa perto", links: zonasFor("comprar", ["oliveirinha", "aradas", "sao-bernardo", "aveiro"]) },
          { title: "Parceiros", links: [{ href: "https://grupofreitasrenovacoes.pt", label: "Grupo Freitas Renovações", text: "Obras e remodelações em Aveiro", external: true }] },
        ]}
      />
    </div>
  );
}
