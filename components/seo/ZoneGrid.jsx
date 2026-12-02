import Link from "next/link";

// Lista de localidades com ligação para a página de cada uma.
export function ZoneGrid({ title, base, verbo, items }) {
  return (
    <section className="mb-12">
      <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#0A0A0A] md:text-[32px]">{title}</h2>
      <ul className="mt-6 grid grid-cols-1 border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((l) => (
          <li key={l.slug} className="border-b border-neutral-200 sm:odd:pr-6 lg:pr-6">
            <Link href={`${base}/${l.slug}`} className="group flex items-start justify-between gap-4 py-5">
              <span>
                <span className="block text-[17px] font-medium text-[#0A0A0A]">
                  {verbo} em {l.nomeCurto || l.nome}
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-neutral-500">{l.destaques[0]}</span>
              </span>
              <span aria-hidden="true" className="text-neutral-500 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
