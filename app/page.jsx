import { Navbar14 } from "@/components/shared/Navbar14";
import { IntroHero } from "@/components/IntroHero";
import { InvestmentForm } from "@/components/inicio/InvestmentForm";
import { MonoHome, MonoMobileHome } from "@/components/mono/MonoHome";
import ReactDOM from "react-dom";

// imagem principal pedida logo no início do HTML (LCP), no tamanho certo para cada ecrã
const HERO = "/mono/hero-cut.webp";
const heroUrl = (w) => `/_next/image?url=${encodeURIComponent(HERO)}&w=${w}&q=80`;

// A página segue o template MONO (v0) no computador e no telemóvel: ver components/mono.
// No telemóvel, as secções entram em cascata (Emaar): cada uma fica presa ao ecrã
// e a seguinte sobe por cima.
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
      {/* Telemóvel: o mesmo design do computador, com as secções em cascata */}
      <MonoMobileHome />
      {/* Formulário: só o modal (abre a partir dos botões, no telemóvel e no computador) */}
      <InvestmentForm sectionClassName="hidden" />
      {/* Computador */}
      <MonoHome />
    </div>
  );
}
