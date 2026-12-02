import { SITE, SITE_URL } from "./site";

// Ajudas para dados estruturados (schema.org) e metadados.
export const abs = (path = "/") => `${SITE_URL}${path}`;
export const ORG_ID = `${SITE_URL}/#empresa`;

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.href) })),
  };
}

export function faqLd(faqs) {
  if (!faqs?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function pageMeta({ title, description, path, image = "/og.jpg", keywords, type = "website" }) {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { type, locale: "pt_PT", siteName: SITE.name, url: path, title: `${title} | ${SITE.name}`, description, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [image] },
  };
}
