import { notFound } from "next/navigation";
import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { GUIAS, getGuia } from "@/lib/guias";
import { getTool } from "@/lib/tools";
import { breadcrumbLd, faqLd, pageMeta, abs, ORG_ID } from "@/lib/seo";
import { guiasFor, zonasFor } from "@/lib/related";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  const g = getGuia(params.slug);
  if (!g) return {};
  return { ...pageMeta({ title: g.title, description: g.description, path: `/guias/${g.slug}`, image: g.img, type: "article" }) };
}

const fmt = (d) => new Date(d).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });

export default function Page({ params }) {
  const g = getGuia(params.slug);
  if (!g) notFound();
  const crumbs = [
    { name: "Início", href: "/" },
    { name: "Guias", href: "/guias" },
    { name: g.h1, href: `/guias/${g.slug}` },
  ];
  const tools = g.tools.map(getTool).filter(Boolean);
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd([{ q: g.h1, a: g.resposta }, ...g.faqs]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            image: abs(g.img),
            datePublished: g.data,
            dateModified: g.data,
            inLanguage: "pt-PT",
            mainEntityOfPage: abs(`/guias/${g.slug}`),
            author: { "@type": "Organization", name: SITE.name, url: abs("/") },
            publisher: { "@id": ORG_ID },
          },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow={`Guia · ${g.intent === "comprar" ? "Comprar" : "Vender"}`}
        title={g.h1}
        answer={g.resposta}
        updated={fmt(g.data)}
        img={g.img}
        imgAlt={g.h1}
        sections={g.sections}
        faqs={g.faqs}
        intent={g.intent}
        related={[
          { title: "Ferramentas", links: tools.map((t) => ({ href: `/ferramentas/${t.slug}`, label: t.nome })) },
          { title: "Outros guias", links: guiasFor(null, g.slug).slice(0, 5) },
          { title: g.intent === "comprar" ? "Comprar casa por zona" : "Vender casa por zona", links: zonasFor(g.intent).slice(0, 6) },
        ]}
      />
    </div>
  );
}
