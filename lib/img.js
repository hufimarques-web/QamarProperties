// Imagens responsivas servidas pelo otimizador do Next.js (AVIF/WebP no tamanho certo
// para cada ecrã). Uso: <img {...img("/real/x.jpg")} alt="" />
// PNG, SVG e endereços externos ficam como estão.
const WIDTHS = [640, 828, 1080, 1200, 1920];

export function img(src, sizes = "100vw", q = 75) {
  if (typeof src !== "string" || !src.startsWith("/") || !/\.(jpe?g|webp)$/i.test(src)) return { src };
  const u = (w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`;
  return {
    src: u(1920),
    srcSet: WIDTHS.map((w) => `${u(w)} ${w}w`).join(", "),
    sizes,
    decoding: "async",
    loading: "lazy",
  };
}
