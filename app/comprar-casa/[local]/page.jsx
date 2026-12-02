import { notFound } from "next/navigation";
import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { zonaPage, zonaSlugs, INTENTS } from "@/lib/zonas";
import { breadcrumbLd, faqLd, pageMeta, abs, ORG_ID } from "@/lib/seo";

const INTENT = "comprar";
export const dynamicParams = false;
export const generateStaticParams = zonaSlugs;

export function generateMetadata({ params }) {
  const z = zonaPage(INTENT, params.local);
  if (!z) return {};
  return pageMeta({
    title: z.title,
    description: z.description,
    path: `${z.base}/${z.l.slug}`,
    keywords: [`${INTENTS[INTENT].verbo.toLowerCase()} ${z.n}`, `imobiliária ${z.n}`, `casas ${z.n}`, `apartamentos ${z.n}`, `moradias ${z.n}`],
  });
}

export default function Page({ params }) {
  const z = zonaPage(INTENT, params.local);
  if (!z) notFound();
  const crumbs = [
    { name: "Início", href: "/" },
    { name: INTENTS[INTENT].verbo, href: z.base },
    { name: z.n, href: `${z.base}/${z.l.slug}` },
  ];
  return (
    <div>
      <Navbar14 />
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd(z.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: z.h1,
            serviceType: INTENT === "vender" ? "Mediação na venda de imóveis" : "Apoio na compra de imóveis",
            url: abs(`${z.base}/${z.l.slug}`),
            description: z.description,
            provider: { "@id": ORG_ID },
            areaServed: {
              "@type": z.l.tipo === "concelho" ? "City" : "Place",
              name: z.l.tipo === "freguesia" ? `${z.l.nome}, ${z.l.concelho}` : z.l.nome,
              containedInPlace: { "@type": "AdministrativeArea", name: "Região de Aveiro, Portugal" },
            },
          },
        ]}
      />
      <ContentPage
        crumbs={crumbs}
        eyebrow={z.l.tipo === "freguesia" ? `Freguesia de ${z.l.concelho}` : "Região de Aveiro"}
        title={z.h1}
        lead={z.lead}
        answer={z.answer}
        img={INTENT === "vender" ? "/ilustracoes/porta-vender.jpg" : "/ilustracoes/porta-comprar.jpg"}
        imgAlt={z.h1}
        tool={INTENT === "vender" ? "simulador-venda-casa" : null}
        sections={z.sections}
        faqs={z.faqs}
        related={z.related}
        intent={INTENT}
      />
    </div>
  );
}
