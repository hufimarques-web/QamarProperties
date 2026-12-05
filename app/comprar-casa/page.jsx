import { Navbar14 } from "@/components/shared/Navbar14";
import { ContentPage } from "@/components/seo/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ZoneGrid } from "@/components/seo/ZoneGrid";
import { CONCELHOS, FREGUESIAS } from "@/lib/locais";
import { INTENTS } from "@/lib/zonas";
import { toolsFor, guiasFor } from "@/lib/related";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

const INTENT = "comprar";
const I = INTENTS[INTENT];
const VENDER = INTENT === "vender";
const TITLE = VENDER ? "Vender casa em Aveiro e na Região de Aveiro" : "Comprar casa em Aveiro e na Região de Aveiro";
const DESC = VENDER
  ? "Gestores de propriedades em Aveiro para vender casa com valor líquido: diga quanto quer receber. Ílhavo, Águeda, Ovar, Vagos, Albergaria, Estarreja e todas as freguesias de Aveiro."
  : "Comprar casa em Aveiro, Ílhavo, Águeda, Ovar, Vagos e toda a Região de Aveiro, com relatório da casa, orçamento de obra e crédito simulado antes da visita.";

export const metadata = pageMeta({ title: TITLE, description: DESC, path: I.base, keywords: [VENDER ? "vender casa Aveiro" : "comprar casa Aveiro", "gestão patrimonial Aveiro", "casas Aveiro", "Região de Aveiro"] });

const crumbs = [
  { name: "Início", href: "/" },
  { name: I.verbo, href: I.base },
];

export default function Page() {
  return (
    <div>
      <Navbar14 />
      <JsonLd data={breadcrumbLd(crumbs)} />
      <ContentPage
        crumbs={crumbs}
        eyebrow="Região de Aveiro"
        title={TITLE}
        lead={DESC}
        intent={INTENT}
        related={[
          { title: "Ferramentas", links: toolsFor(INTENT) },
          { title: "Guias", links: guiasFor(INTENT) },
          { title: VENDER ? "Também compramos" : "Também vendemos", links: [{ href: VENDER ? "/comprar-casa" : "/vender-casa", label: VENDER ? "Comprar casa na Região de Aveiro" : "Vender casa na Região de Aveiro" }] },
        ]}
      >
        <ZoneGrid title="Concelhos" base={I.base} verbo={I.verbo} items={CONCELHOS} />
        <ZoneGrid title="Freguesias do concelho de Aveiro" base={I.base} verbo={I.verbo} items={FREGUESIAS} />
      </ContentPage>
    </div>
  );
}
