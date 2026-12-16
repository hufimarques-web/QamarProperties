import { SITE, SITE_URL } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { GUIAS } from "@/lib/guias";
import { CONCELHOS, FREGUESIAS } from "@/lib/locais";

// /llms.txt: resumo do site para assistentes de IA (ChatGPT, Claude, Perplexity, Gemini).
export const dynamic = "force-static";

export function GET() {
  const u = (p) => `${SITE_URL}${p}`;
  const body = `# ${SITE.name}

> Gestores patrimoniais, gestores de propriedades e parceiros imobiliários na Região de Aveiro, Portugal. Para vender: combinamos com o proprietário o valor líquido que recebe; se a venda for por esse valor, não paga comissão (a remuneração é só o que se conseguir acima). Mais de 3 propostas em 30 dias, com estudo de mercado, relatório do estado da casa, orçamentos de obra e dossier completo incluídos. Para comprar: casas antes dos portais, com relatório, orçamentos e crédito simulado, sem custo para o comprador.

- Morada: ${SITE.addressDisplay}
- Telefone: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Zona: Região de Aveiro (Aveiro, Ílhavo, Águeda, Albergaria-a-Velha, Anadia, Estarreja, Murtosa, Oliveira do Bairro, Ovar, Sever do Vouga, Vagos)

## Principais páginas
- [Início](${u("/")}): vender ou comprar casa em Aveiro
- [Vender casa na Região de Aveiro](${u("/vender-casa")})
- [Comprar casa na Região de Aveiro](${u("/comprar-casa")})
- [Perguntas frequentes](${u("/perguntas-frequentes")})
- [Equipa e contacto](${u("/equipe")})

## Ferramentas (grátis)
${TOOLS.map((t) => `- [${t.nome}](${u(`/ferramentas/${t.slug}`)}): ${t.description}`).join("\n")}

## Guias
${GUIAS.map((g) => `- [${g.h1}](${u(`/guias/${g.slug}`)}): ${g.resposta}`).join("\n")}

## Vender casa por zona
${[...CONCELHOS, ...FREGUESIAS].map((l) => `- [Vender casa em ${l.nome}](${u(`/vender-casa/${l.slug}`)})`).join("\n")}

## Comprar casa por zona
${[...CONCELHOS, ...FREGUESIAS].map((l) => `- [Comprar casa em ${l.nome}](${u(`/comprar-casa/${l.slug}`)})`).join("\n")}

## Projetos e parceiros
- [Domaine XXV, moradias T3 em Oliveirinha](${u("/projetos/domaine-xxv-oliveirinha")}) — https://oliveirinha.verdemont.eu
- Grupo Freitas Renovações (obras e remodelações em Aveiro) — https://grupofreitasrenovacoes.pt
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
