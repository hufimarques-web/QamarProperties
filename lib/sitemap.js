import { SITE_URL } from "./site";
import { LOCAIS } from "./locais";
import { TOOLS } from "./tools";
import { GUIAS } from "./guias";

// Sitemaps para o Google Search Console: um índice (/sitemap.xml) e um ficheiro por secção,
// para ver a indexação de cada parte do site em separado. Inclui imagens (image:image).
// LASTMOD: atualizar quando o conteúdo mudar (o Google ignora datas que mudam a cada build).
export const LASTMOD = "2026-12-02";

const img = (loc, title) => ({ loc, title });

export const SECTIONS = {
  paginas: () => [
    { path: "/", priority: 1.0, changefreq: "weekly", images: [img("/og.jpg", "Qamar Properties — vender e comprar casa em Aveiro"), img("/ilustracoes/porta-vender.jpg", "Vender casa"), img("/ilustracoes/porta-comprar.jpg", "Comprar casa"), img("/ilustracoes/porta-contas.jpg", "Fazer as contas")] },
    { path: "/vender-casa", priority: 0.9, changefreq: "weekly" },
    { path: "/comprar-casa", priority: 0.9, changefreq: "weekly" },
    { path: "/oportunidades", priority: 0.8, changefreq: "weekly" },
    { path: "/ferramentas", priority: 0.8, changefreq: "monthly" },
    { path: "/guias", priority: 0.7, changefreq: "weekly" },
    { path: "/oportunidade", priority: 0.6, changefreq: "monthly" },
    { path: "/depoimentos", priority: 0.6, changefreq: "monthly" },
    { path: "/perguntas-frequentes", priority: 0.7, changefreq: "monthly" },
    {
      path: "/equipe",
      priority: 0.6,
      changefreq: "monthly",
      images: ["financeiro", "compradores", "vendas", "obras", "imagem", "juridico"].map((k) => img(`/ilustracoes/equipa-${k}.jpg`, `Equipa ${k}`)),
    },
    { path: "/projetos/domaine-xxv-oliveirinha", priority: 0.7, changefreq: "monthly" },
  ],
  zonas: () =>
    LOCAIS.flatMap((l) => [
      { path: `/vender-casa/${l.slug}`, priority: l.tipo === "concelho" ? 0.8 : 0.7, changefreq: "monthly", images: [img("/ilustracoes/porta-vender.jpg", `Vender casa em ${l.nome}`)] },
      { path: `/comprar-casa/${l.slug}`, priority: l.tipo === "concelho" ? 0.8 : 0.7, changefreq: "monthly", images: [img("/ilustracoes/porta-comprar.jpg", `Comprar casa em ${l.nome}`)] },
    ]),
  ferramentas: () => TOOLS.map((t) => ({ path: `/ferramentas/${t.slug}`, priority: 0.8, changefreq: "monthly", images: [img(t.img, t.nome)] })),
  guias: () => GUIAS.map((g) => ({ path: `/guias/${g.slug}`, priority: 0.7, changefreq: "monthly", lastmod: g.data, images: [img(g.img, g.title)] })),
  legal: () =>
    ["/informacao-legal", "/politica-de-privacidade", "/politica-de-cookies", "/resolucao-de-litigios"].map((path) => ({ path, priority: 0.2, changefreq: "yearly" })),
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function urlsetXml(entries) {
  const urls = entries
    .map((e) => {
      const imgs = (e.images || [])
        .map((i) => `\n    <image:image><image:loc>${esc(SITE_URL + i.loc)}</image:loc><image:title>${esc(i.title)}</image:title></image:image>`)
        .join("");
      return `  <url>\n    <loc>${esc(SITE_URL + (e.path === "/" ? "/" : e.path))}</loc>\n    <lastmod>${e.lastmod || LASTMOD}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority.toFixed(1)}</priority>${imgs}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}

export function indexXml() {
  const items = Object.keys(SECTIONS)
    .map((k) => `  <sitemap>\n    <loc>${SITE_URL}/sitemaps/${k}.xml</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export const xmlResponse = (body) =>
  new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
