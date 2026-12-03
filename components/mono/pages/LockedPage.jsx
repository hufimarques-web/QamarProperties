"use client";

import React from "react";
import { motion } from "framer-motion";
import { MonoPage, Btn, EASE, openBuyer } from "../MonoKit";

// Página de acesso reservado: cadeado, nome da página e pedido de acesso.
const openContact = () => window.dispatchEvent(new Event("open-contact"));

export function LockedPage({ title, text, action = "contact", actionLabel = "Pedir acesso" }) {
  return (
    <MonoPage>
      <section className="flex min-h-[100svh] items-center justify-center bg-[#F5F3EE] px-6 py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} className="flex max-w-xl flex-col items-center">
          <span className="flex size-14 items-center justify-center border border-[#0A0A0A]/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" stroke="#0A0A0A" strokeWidth="1.4" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#0A0A0A" strokeWidth="1.4" />
            </svg>
          </span>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">Acesso reservado</p>
          <h1 className="mt-5 text-[40px] font-medium leading-[1.02] tracking-[-0.035em] text-[#0A0A0A] md:text-[64px]">{title}</h1>
          {text && <p className="mt-6 text-[16px] leading-relaxed text-neutral-600 md:text-[18px]">{text}</p>}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Btn onClick={action === "buyer" ? openBuyer : openContact}>{actionLabel}</Btn>
            <Btn href="/" variant="ghost-dark">Voltar ao início</Btn>
          </div>
        </motion.div>
      </section>
    </MonoPage>
  );
}
