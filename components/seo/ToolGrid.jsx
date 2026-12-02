import Link from "next/link";

// Grelha de ferramentas (cartões com ilustração).
export function ToolGrid({ tools }) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((t) => (
        <Link key={t.slug} href={`/ferramentas/${t.slug}`} className="group block border border-neutral-200 bg-white transition-colors hover:border-[#0A0A0A]">
          <div className="overflow-hidden bg-[#F4F3F0]">
            <img src={t.img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
          </div>
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">{t.intent === "comprar" ? "Comprar" : "Vender"}</p>
            <h2 className="mt-2 text-[20px] font-medium tracking-[-0.015em] text-[#0A0A0A]">{t.nome}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-neutral-500">{t.lead}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
