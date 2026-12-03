import { Navbar14 } from "@/components/shared/Navbar14";
import { IntroHero } from "@/components/IntroHero";
import { InvestmentForm } from "@/components/inicio/InvestmentForm";
import { MonoHome } from "@/components/mono/MonoHome";
import ReactDOM from "react-dom";

// primeiro plano do vídeo do topo, pedido logo no início do HTML (LCP)
const POSTER = "/video/hero-poster.jpg";

// Página inicial ao estilo Emaar (igual no computador e no telemóvel), com scroll sempre nativo:
// topo num ecrã, capítulos escuros e as etapas em painéis empilhados (sticky do próprio browser).
export default function Page() {
  ReactDOM.preload(POSTER, { as: "image", fetchPriority: "high" });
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
