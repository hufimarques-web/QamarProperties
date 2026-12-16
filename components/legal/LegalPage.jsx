"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MonoPage, Eyebrow, EASE } from "@/components/mono/MonoKit";
import { SANS } from "@/components/mono/MonoHero";
import { openCookiePreferences } from "./CookiePreferences";

// Página legal simples: título, data e secções de texto.
// Cada secção: { h, p: [parágrafos], list: [itens] }
export const LEGAL_LINKS = [
  { href: "/informacao-legal", label: "Informação legal" },
  { href: "/politica-de-privacidade", label: "Política de privacidade" },
  { href: "/politica-de-cookies", label: "Política de cookies" },
  { href: "/resolucao-de-litigios", label: "Resolução de litígios" },
];

export function LegalPage({ eyebrow = "Informação legal", title, updated, intro, sections, showCookieButton = false }) {
  return (
    <MonoPage>
      <article className="q-paper q-paper--long px-4 pb-20 pt-32 md:px-[5vw] md:pb-32 md:pt-44" style={{ fontFamily: SANS }}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <motion.header
            className="md:col-span-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-5 font-medium leading-[1] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(38px, 4vw, 64px)" }}>
              {title}
            </h1>
            {updated && <p className="mt-6 text-[13px] text-neutral-600">Última atualização: {updated}</p>}
            <nav className="mt-10 hidden border-t border-neutral-200 md:block" aria-label="Páginas legais">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="block border-b border-neutral-200 py-3 text-[14px] text-neutral-600 transition-colors hover:text-[#221A16]">
                  {l.label}
                </Link>
              ))}
              <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="block border-b border-neutral-200 py-3 text-[14px] text-neutral-600 transition-colors hover:text-[#221A16]">
                Livro de Reclamações
              </a>
            </nav>
          </motion.header>

          <motion.div
            className="md:col-span-7 md:col-start-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          >
            {intro && <p className="text-[18px] leading-relaxed text-neutral-700">{intro}</p>}
            {showCookieButton && (
              <button type="button" onClick={openCookiePreferences} className="btn-lux btn-lux--solid-dark mt-8">
                Alterar preferências de cookies
              </button>
            )}
            {sections.map((sec) => (
              <section key={sec.h} className="mt-12 border-t border-neutral-200 pt-8">
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#221A16]">{sec.h}</h2>
                {sec.p?.map((t, i) => (
                  <p key={i} className="mt-4 text-[16px] leading-relaxed text-neutral-600">
                    {t}
                  </p>
                ))}
                {sec.list && (
                  <ul className="mt-4 space-y-2">
                    {sec.list.map((t, i) => (
                      <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-neutral-600">
                        <span aria-hidden="true" className="mt-[10px] block h-1.5 w-1.5 shrink-0 rounded-full bg-[#221A16]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </motion.div>
        </div>
      </article>
    </MonoPage>
  );
}
