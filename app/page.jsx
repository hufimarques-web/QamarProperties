import { Navbar14 } from "@/components/shared/Navbar14";
import { IntroHero } from "@/components/IntroHero";
import { InvestmentForm } from "@/components/inicio/InvestmentForm";
import { MonoHome } from "@/components/mono/MonoHome";
import ReactDOM from "react-dom";

// imagem principal pedida logo no início do HTML (LCP), no tamanho certo para cada ecrã
const HERO = "/mono/hero-cut.webp";
const heroUrl = (w) => `/_next/image?url=${encodeURIComponent(HERO)}&w=${w}&q=80`;

// Página inicial ao estilo Emaar (igual no computador e no telemóvel), com scroll sempre nativo:
// topo num ecrã, capítulos escuros e as etapas em painéis empilhados (sticky do próprio browser).
export default function Page() {
  ReactDOM.preload(heroUrl(1920), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: [640, 828, 1080, 1200, 1920].map((w) => `${heroUrl(w)} ${w}w`).join(", "),
    imageSizes: "(max-width: 767px) 120svh, 100vw",
  });
  return (
    <div>
      <Navbar14 />
      <IntroHero />
      {/* Formulário: só o modal (abre a partir dos botões, no telemóvel e no computador) */}
      <InvestmentForm sectionClassName="hidden" />
      {/* Computador e telemóvel: a mesma página */}
      <MonoHome />
    </div>
  );
}
