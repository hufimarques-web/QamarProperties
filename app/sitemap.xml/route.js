import { indexXml, xmlResponse } from "@/lib/sitemap";

// Índice de sitemaps: submeter este endereço no Google Search Console (/sitemap.xml).
export const dynamic = "force-static";
export function GET() {
  return xmlResponse(indexXml());
}
