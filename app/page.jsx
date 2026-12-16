import fs from "fs";
import path from "path";
import { Navbar14 } from "@/components/shared/Navbar14";
import { IntroHero } from "@/components/IntroHero";
import { InvestmentForm } from "@/components/inicio/InvestmentForm";
import { MonoHome } from "@/components/mono/MonoHome";
import { img as rimg } from "@/lib/img";

// capa do topo, pedida logo no início do HTML (LCP): o primeiro plano da montagem
// (Aveiro visto do ar), horizontal no computador e vertical no telemóvel (cada ecrã pede só a sua)
const POSTER = "/video/topo-v3-h.jpg";
const POSTER_M = "/video/topo-v3.jpg";

// vídeo de apresentação dos fundadores: aparece sozinho assim que o ficheiro existir em public/video
function presentation() {
  const has = (f) => (fs.existsSync(path.join(process.cwd(), "public", "video", f)) ? `/video/${f}` : null);
  const src = has("apresentacao.mp4");
  return src ? { src, poster: has("apresentacao.jpg"), captions: has("apresentacao.vtt") } : null;
}

// fotografias dos fundadores: entram sozinhas assim que existirem em public/real
function founders() {
  const has = (f) => (fs.existsSync(path.join(process.cwd(), "public", "real", f)) ? `/real/${f}` : null);
  return { andre: has("andre.jpg"), hugo: has("hugo.jpg") };
}

// Página inicial ao estilo Emaar (igual no computador e no telemóvel), com scroll sempre nativo:
// topo num ecrã, capítulos escuros e as etapas em painéis empilhados (sticky do próprio browser).
export default function Page() {
  // a capa no tamanho certo para cada ecrã (a mesma que o <img> do topo pede)
  const cover = rimg(POSTER);
  const coverM = rimg(POSTER_M);
  return (
    <div>
      <link rel="preload" as="image" media="(min-width: 768px)" fetchPriority="high" href={cover.src} imageSrcSet={cover.srcSet} imageSizes={cover.sizes} />
      <link rel="preload" as="image" media="(max-width: 767px)" fetchPriority="high" href={coverM.src} imageSrcSet={coverM.srcSet} imageSizes={coverM.sizes} />
      <Navbar14 />
      <IntroHero />
      {/* Formulário: só o modal (abre a partir dos botões, no telemóvel e no computador) */}
      <InvestmentForm sectionClassName="hidden" />
      {/* Computador e telemóvel: a mesma página */}
      <MonoHome video={presentation()} photos={founders()} />
    </div>
  );
}
