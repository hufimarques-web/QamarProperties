import { GradientPause } from "@/components/shared/GradientPause";
import "./globals.css";
import { sans, serif } from "./fonts";
import { SITE, SITE_URL } from "@/lib/site";
import { LOCAIS } from "@/lib/locais";
import { MobileTabBar } from "@/components/shared/MobileTabBar";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { CookiePreferences } from "@/components/legal/CookiePreferences";
import { ContactPanel } from "@/components/shared/ContactPanel";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Parceiros imobiliários em Aveiro: vender e comprar casa | Qamar Properties",
    template: "%s | Qamar Properties",
  },
  description:
    "Gestores patrimoniais e parceiros imobiliários em Aveiro para vender e comprar casa. Combinamos quanto recebe: estudo de mercado, relatório da casa, orçamentos de obra e mais de 3 propostas em 30 dias, sem comissão a somar.",
  keywords: [
    "gestão patrimonial Aveiro",
    "vender casa Aveiro",
    "comprar casa Aveiro",
    "vender apartamento Aveiro",
    "vender moradia Aveiro",
    "casas à venda Aveiro",
    "apartamentos à venda Aveiro",
    "moradias à venda Aveiro",
    "avaliação casa Aveiro",
    "vender casa sem comissão",
    "valor líquido",
    "simulador crédito habitação",
    "Região de Aveiro",
    "Ílhavo",
    "Esgueira",
    "Aradas",
  ],
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: SITE.name,
    url: "/",
    title: "Parceiros imobiliários em Aveiro: vender e comprar casa com tudo por escrito",
    description: SITE.shortDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Qamar Properties — parceiros imobiliários em Aveiro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parceiros imobiliários em Aveiro: vender e comprar casa com tudo por escrito",
    description: SITE.shortDescription,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: true },
  // Google Search Console: pôr aqui o código de verificação (meta tag), se usar esse método
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "LocalBusiness"],
  "@id": `${SITE_URL}/#empresa`,
  name: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo/qamar-logo-dark.png`,
  image: `${SITE_URL}/og.jpg`,
  description: SITE.shortDescription,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Aveiro",
    addressRegion: "Aveiro",
    addressCountry: "PT",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.6405, longitude: -8.6538 },
  areaServed: LOCAIS.map((l) => ({ "@type": l.tipo === "concelho" ? "City" : "Place", name: l.tipo === "freguesia" ? `${l.nome}, ${l.concelho}` : l.nome })),
  knowsAbout: ["Venda de imóveis", "Compra de casa", "Crédito habitação", "IMT", "Mais-valias", "Relatório técnico de imóveis", "Orçamentos de obra"],
  knowsLanguage: ["pt-PT"],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Venda de casa com valor líquido", url: `${SITE_URL}/vender-casa` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Apoio na compra de casa", url: `${SITE_URL}/comprar-casa` } },
  ],
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  url: SITE_URL,
  name: SITE.name,
  inLanguage: "pt-PT",
  publisher: { "@id": `${SITE_URL}/#empresa` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-PT" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationLd, websiteLd]) }}
        />
      </head>
      <body>
        <a href="#conteudo" className="q-skip">Saltar para o conteúdo</a>
        {children}
        {/* Espaço para a barra inferior do telemóvel não tapar o rodapé */}
        <div className="h-[calc(60px+env(safe-area-inset-bottom))] bg-[#221A16] md:hidden" aria-hidden="true" />
        <GradientPause />
        <MobileTabBar />
        <WhatsAppButton />
        <CookiePreferences />
        <ContactPanel />
      </body>
    </html>
  );
}
