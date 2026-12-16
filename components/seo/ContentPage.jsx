"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MonoPage, Eyebrow, EASE, fadeUp, openSeller, openBuyer } from "@/components/mono/MonoKit";
import { SANS } from "@/components/mono/MonoHero";
import { ToolRenderer } from "@/components/tools/Tools";
import { img as rimg } from "@/lib/img";

// Página de conteúdo para SEO (ferramentas, zonas, guias, projetos), no estilo MONO.
// Ordem pensada para o Google e para os assistentes de IA:
// migalhas → H1 → resposta curta → ferramenta → secções → perguntas → ligações internas → CTA.

function Crumbs({ items }) {
  return (
    <nav aria-label="Caminho" className="text-[12px] text-neutral-600">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? (
              <Link href={it.href} className="transition-colors hover:text-[#221A16]">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-neutral-700">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ s, i }) {
  return (
    <motion.section className="border-t border-neutral-200 py-10 md:py-12" {...fadeUp(0)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
        <h2 className="q3d-title text-[26px] font-medium leading-[1.1] tracking-[-0.025em] text-[#221A16] md:col-span-4 md:text-[32px]">{s.h}</h2>
        <div className="md:col-span-7 md:col-start-6">
          {s.p?.map((t, k) => (
            <p key={k} className="mb-4 text-[17px] leading-relaxed text-neutral-600 last:mb-0">
              {t}
            </p>
          ))}
          {s.list && (
            <ul className="space-y-3">
              {s.list.map((t, k) => (
                <li key={k} className="flex gap-3 text-[17px] leading-relaxed text-neutral-600">
                  <span aria-hidden="true" className="mt-[11px] block h-1.5 w-1.5 shrink-0 rounded-full bg-[#221A16]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
          {s.links && (
            <div className="mt-5 flex flex-wrap gap-2">
              {s.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="border border-neutral-300 px-4 py-2 text-[14px] text-[#221A16] transition-colors hover:border-[#221A16]"
                >
                  {l.label}
                  {l.external ? " ↗" : " →"}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function Faqs({ faqs }) {
  return (
    <section className="border-t border-neutral-200 py-10 md:py-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
        <h2 className="q3d-title text-[26px] font-medium leading-[1.1] tracking-[-0.025em] text-[#221A16] md:col-span-4 md:text-[32px]">Perguntas frequentes</h2>
        <div className="border-t border-neutral-200 md:col-span-7 md:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-neutral-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium tracking-[-0.01em] text-[#221A16] [&::-webkit-details-marker]:hidden">
                <h3 className="font-medium">{f.q}</h3>
                <span aria-hidden="true" className="text-2xl font-light text-neutral-600 transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 text-[16px] leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Related({ groups }) {
  return (
    <section className="border-t border-neutral-200 py-10 md:py-12">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">{g.title}</p>
            <ul className="mt-4 border-t border-neutral-200">
              {g.links.map((l) => (
                <li key={l.href} className="border-b border-neutral-200">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="flex items-center justify-between gap-4 py-3 text-[15px] text-[#221A16] transition-colors hover:text-neutral-600"
                  >
                    <span>
                      {l.label}
                      {l.text && <span className="block text-[13px] text-neutral-600">{l.text}</span>}
                    </span>
                    <span aria-hidden="true">{l.external ? "↗" : "→"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Cta({ intent }) {
  const buy = intent === "comprar";
  return (
    <section className="silk-dark q-round-lg mb-10 mt-6 flex flex-col items-center gap-8 p-8 text-center text-white md:p-16">
      <div className="flex max-w-4xl flex-col items-center">
        <Eyebrow light>{buy ? "Comprar com a Qamar" : "Vender com a Qamar"}</Eyebrow>
        <p className="mt-5 font-medium leading-[1.05] tracking-[-0.03em]" style={{ fontSize: "clamp(34px, 4vw, 60px)" }}>
          {buy ? "Casas antes dos portais, com tudo por escrito." : "Combinamos quanto recebe. Nós tratamos do resto."}
        </p>
        <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/70">
          {buy
            ? "Relatório do estado da casa, orçamentos de obra, crédito simulado e dossier completo antes de fazer proposta. Sem custo para quem compra."
            : "Estudo de mercado, relatório da casa, orçamentos de obra e dossier completo. Mais de 3 propostas em 30 dias, sem comissão a somar."}
        </p>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-3 md:max-w-none md:flex-row md:justify-center md:[&>*]:!w-auto md:[&>*]:shrink-0">
        {buy ? (
          <>
            <button type="button" onClick={openBuyer} className="btn-lux btn-lux--solid-light w-full">Quero comprar</button>
            <Link href="/ferramentas/simulador-credito-habitacao" className="btn-lux btn-lux--ghost-light w-full">Simular crédito</Link>
          </>
        ) : (
          <>
            <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light w-full">Pedir estudo de mercado</button>
            <Link href="/ferramentas/simulador-venda-casa" className="btn-lux btn-lux--ghost-light w-full">Fazer as contas</Link>
          </>
        )}
      </div>
    </section>
  );
}

export function ContentPage({ crumbs, eyebrow, title, lead, answer, img, imgAlt = "", tool, sections = [], faqs = [], related = [], intent = "vender", updated, children }) {
  return (
    <MonoPage buyer={intent === "comprar"}>
      <article className="q-paper q-paper--long px-4 pb-16 pt-28 md:px-[5vw] md:pb-24 md:pt-36" style={{ fontFamily: SANS }}>
        <div className="mx-auto max-w-[1400px]">
          <Crumbs items={crumbs} />
          <div className="mt-8 grid grid-cols-1 items-end gap-10 md:mt-12 md:grid-cols-12">
            <header className={`q-rise ${img ? "md:col-span-7" : "md:col-span-9"}`}>
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              <h1 className="mt-5 font-medium leading-[1] tracking-[-0.04em] text-[#221A16]" style={{ fontSize: "clamp(40px, 5.2vw, 88px)" }}>
                {title}
              </h1>
              {lead && <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-neutral-600 md:text-[20px]">{lead}</p>}
              {updated && <p className="mt-4 text-[12px] text-neutral-600">Atualizado em {updated}</p>}
            </header>
            {img && (
              <div className="q-rise q-rise--late md:col-span-4 md:col-start-9">
                <img {...rimg(img)} alt={imgAlt} className="aspect-square w-full rounded-[3px] bg-[#F5F0EA] object-cover" />
              </div>
            )}
          </div>

          {answer && (
            <div className="q-rise q-rise--late mt-12 border-l-2 border-[#221A16] bg-white/75 px-6 py-5 md:mt-16 md:px-8 md:py-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">Resposta rápida</p>
              <p className="mt-3 text-[18px] leading-relaxed text-[#221A16] md:text-[20px]">{answer}</p>
            </div>
          )}

          {tool && (
            <div id="ferramenta" className="mt-12 md:mt-16">
              <ToolRenderer slug={tool} />
            </div>
          )}

          <div className="mt-12 md:mt-16">
            {children}
            {sections.map((s, i) => (
              <Section key={s.h} s={s} i={i} />
            ))}
            {faqs.length > 0 && <Faqs faqs={faqs} />}
            {related.length > 0 && <Related groups={related} />}
          </div>

          <Cta intent={intent} />
        </div>
      </article>
    </MonoPage>
  );
}
