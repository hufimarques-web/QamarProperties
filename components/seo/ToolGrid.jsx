import Link from "next/link";

// Grelha de ferramentas (cartões com ilustração).
export function ToolGrid({ tools }) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((t) => (
        <Link key={t.slug} href={`/ferramentas/${t.slug}`} className="group block border border-neutral-200 bg-white transition-colors hover:border-[#221A16]">
          <div className="flex h-full flex-col p-6 text-center md:p-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">{t.intent === "comprar" ? "Comprar" : "Vender"}</p>
            <h2 className="mt-2 text-[20px] font-medium tracking-[-0.015em] text-[#221A16]">{t.nome}</h2>
            <p className="mt-2 flex-1 text-[14px] leading-relaxed text-neutral-600">{t.lead}</p>
            <p className="mt-6 text-[13px] font-medium text-[#221A16]">Abrir ferramenta →</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
