"use client";

import React from "react";
import { motion } from "framer-motion";
import { MonoPage, EASE, openBuyer } from "../MonoKit";

// Ecrã da palavra-passe das páginas reservadas.
const openContact = () => window.dispatchEvent(new Event("open-contact"));

export function PasswordPage({ pagina, title, erro }) {
  const vip = pagina === "/lista-vip";
  return (
    <MonoPage buyer={vip}>
      <section className="flex min-h-[100svh] items-center justify-center bg-[#F5F3EE] px-6 py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} className="flex w-full max-w-md flex-col items-center">
          <span className="flex size-14 items-center justify-center border border-[#0A0A0A]/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" stroke="#0A0A0A" strokeWidth="1.4" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#0A0A0A" strokeWidth="1.4" />
            </svg>
          </span>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">Acesso reservado</p>
          <h1 className="mt-5 text-[40px] font-medium leading-[1.02] tracking-[-0.035em] text-[#0A0A0A] md:text-[56px]">{title}</h1>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
            {vip ? "Reservado a membros da lista. Introduza a palavra-passe que lhe enviámos." : "Reservado a clientes. Introduza a palavra-passe que lhe enviámos."}
          </p>
          <form method="POST" action="/api/acesso" className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
            <input type="hidden" name="pagina" value={pagina} />
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              placeholder="Palavra-passe"
              aria-label="Palavra-passe"
              className="min-h-[48px] flex-1 border border-[#0A0A0A]/20 bg-white px-4 text-[15px] text-[#0A0A0A] outline-none focus:border-[#0A0A0A]"
            />
            <button type="submit" className="btn-lux btn-lux--solid-dark">
              Entrar
            </button>
          </form>
          {erro && <p className="mt-4 text-[13px] text-[#A3402F]">Palavra-passe errada. Tente outra vez.</p>}
          <button type="button" onClick={vip ? openBuyer : openContact} className="mt-8 text-[13px] text-neutral-600 underline underline-offset-4 hover:text-[#0A0A0A]">
            {vip ? "Ainda não está na lista? Inscreva-se" : "Não tem acesso? Peça-nos"}
          </button>
        </motion.div>
      </section>
    </MonoPage>
  );
}
