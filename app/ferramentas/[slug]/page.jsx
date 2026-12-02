import { notFound } from "next/navigation";
import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { TOOLS, getTool } from "@/lib/tools";
import { breadcrumbLd, faqLd, pageMeta, abs, ORG_ID } from "@/lib/seo";
import { toolsFor, guiasFor, zonasFor } from "@/lib/related";
import { GUIAS } from "@/lib/guias";

export const dynamicParams = false;
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const t = getTool(params.slug);
  if (!t) return {};
  return pageMeta({ title: t.title, description: t.description, path: `/ferramentas/${t.slug}`, keywords: t.keywords, image: t.img });
}

export default function Page({ params }) {
  const t = getTool(params.slug);
  if (!t) notFound();
  const crumbs = [
    { name: "Início", href: "/" },
    { name: "Ferramentas", href: "/ferramentas" },
    { name: t.nome, href: `/ferramentas/${t.slug}` },
  ];
  const guias = GUIAS.filter((g) => g.tools.includes(t.slug)).map((g) => ({ href: `/guias/${g.slug}`, label: g.h1 }));
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd(t.faqs),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: t.nome,
            url: abs(`/ferramentas/${t.slug}`),
            description: t.description,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            inLanguage: "pt-PT",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            provider: { "@id": ORG_ID },
          },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow={`Ferramenta · ${t.intent === "comprar" ? "Comprar" : "Vender"}`}
        title={t.h1}
        lead={t.lead}
        img={t.img}
        imgAlt={`Ilustração: ${t.nome}`}
        tool={t.slug}
        sections={t.sections}
        faqs={t.faqs}
        intent={t.intent}
        related={[
          { title: "Outras ferramentas", links: toolsFor(null, t.slug) },
          { title: "Guias", links: guias.length ? guias : guiasFor(t.intent) },
          { title: t.intent === "comprar" ? "Comprar casa por zona" : "Vender casa por zona", links: zonasFor(t.intent).slice(0, 8) },
        ]}
      />
    </div>
  );
}
