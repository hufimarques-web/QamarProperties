import Link from "next/link";
import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { GUIAS } from "@/lib/guias";
import { breadcrumbLd, pageMeta, abs } from "@/lib/seo";
import { toolsFor, zonasFor } from "@/lib/related";

const TITLE = "Guias para vender e comprar casa";
const DESC = "Respostas claras sobre vender e comprar casa em Portugal: custos, documentos, IMT, CPCV, crédito habitação e taxa de esforço. Atualizado para 2026.";
export const metadata = pageMeta({ title: TITLE, description: DESC, path: "/guias" });

const crumbs = [
  { name: "Início", href: "/" },
  { name: "Guias", href: "/guias" },
];

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          { "@context": "https://schema.org", "@type": "ItemList", name: TITLE, itemListElement: GUIAS.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/guias/${g.slug}`), name: g.title })) },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow="Guias"
        title="Respostas sem letra pequena."
        lead={DESC}
        related={[
          { title: "Ferramentas para vender", links: toolsFor("vender") },
          { title: "Ferramentas para comprar", links: toolsFor("comprar") },
          { title: "Zonas", links: zonasFor("vender").slice(0, 6) },
        ]}
      >
        <ul className="mb-12 grid grid-cols-1 border-t border-neutral-200 md:grid-cols-2">
          {GUIAS.map((g) => (
            <li key={g.slug} className="border-b border-neutral-200 md:odd:pr-10">
              <Link href={`/guias/${g.slug}`} className="group block py-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">{g.intent === "comprar" ? "Comprar" : "Vender"}</p>
                <h2 className="mt-2 text-[22px] font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] group-hover:underline group-hover:underline-offset-4">{g.h1}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-500">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </ContentPage>
    </div>
  );
}
