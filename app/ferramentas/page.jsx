import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { ToolGrid } from "@/components/seo/ToolGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { TOOLS } from "@/lib/tools";
import { breadcrumbLd, pageMeta, abs } from "@/lib/seo";
import { guiasFor, zonasFor } from "@/lib/related";

const TITLE = "Ferramentas e simuladores imobiliários grátis";
const DESC =
  "Simuladores e calculadoras grátis para vender e comprar casa: quanto recebe na venda, crédito habitação, IMT, comissão imobiliária, taxa de esforço e mais-valias.";

export const metadata = pageMeta({ title: TITLE, description: DESC, path: "/ferramentas", keywords: ["simulador crédito habitação", "calculadora IMT", "simulador venda casa", "calculadora mais-valias"] });

const crumbs = [
  { name: "Início", href: "/" },
  { name: "Ferramentas", href: "/ferramentas" },
];

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: TITLE,
            itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/ferramentas/${t.slug}`), name: t.nome })),
          },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow="Ferramentas"
        title="Todas as contas, antes de decidir."
        lead="Simuladores e calculadoras grátis para quem vende e para quem compra casa. Sem registo, com as regras e os impostos de 2026."
        related={[
          { title: "Guias para vender", links: guiasFor("vender") },
          { title: "Guias para comprar", links: guiasFor("comprar") },
          { title: "Zonas", links: zonasFor("vender").slice(0, 6) },
        ]}
      >
        <ToolGrid tools={TOOLS} />
      </ContentPage>
    </div>
  );
}
