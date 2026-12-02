import { TOOLS, getTool } from "./tools";
import { GUIAS } from "./guias";
import { LOCAIS, getLocal, nomeCurto } from "./locais";

// Ligações internas entre ferramentas, guias e zonas (ajudam o Google a perceber o site).
export const toolLink = (t) => ({ href: `/ferramentas/${t.slug}`, label: t.nome });
export const guiaLink = (g) => ({ href: `/guias/${g.slug}`, label: g.h1 });

export function toolsFor(intent, except) {
  return TOOLS.filter((t) => t.slug !== except && (!intent || t.intent === intent)).map(toolLink);
}

export function guiasFor(intent, except) {
  return GUIAS.filter((g) => g.slug !== except && (!intent || g.intent === intent)).map(guiaLink);
}

export function zonasFor(intent, slugs) {
  const base = intent === "comprar" ? "/comprar-casa" : "/vender-casa";
  const verbo = intent === "comprar" ? "Comprar casa em" : "Vender casa em";
  const list = slugs ? slugs.map(getLocal).filter(Boolean) : LOCAIS.filter((l) => l.tipo === "concelho");
  return list.map((l) => ({ href: `${base}/${l.slug}`, label: `${verbo} ${nomeCurto(l)}` }));
}

export const PARCEIROS = [
  {
    href: "https://grupofreitasrenovacoes.pt",
    label: "Grupo Freitas Renovações",
    text: "Obras e remodelações em Aveiro",
    external: true,
  },
  {
    href: "/projetos/domaine-xxv-oliveirinha",
    label: "Domaine XXV · Oliveirinha",
    text: "Moradias T3 novas em Aveiro",
  },
];

export { getTool };
