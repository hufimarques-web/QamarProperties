"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sendWhatsApp } from "@/lib/contact";

// Inscrição na Lista VIP: o objetivo é ficarmos com os contactos de quem quer comprar.
// Como os outros formulários do site, abre o WhatsApp da Qamar com o pedido já escrito.

const EASE = [0.16, 1, 0.3, 1];
const ZONAS = ["Aveiro (centro)", "Esgueira / Aradas / Glória e Vera Cruz", "Ílhavo / Gafanhas", "Costa Nova / Barra", "Qualquer zona da Região de Aveiro"];
const TIPOS = ["T0 / T1", "T2", "T3", "T4 ou mais", "Moradia"];
const BUDGETS = ["Até 200 000 €", "200 000 € a 300 000 €", "300 000 € a 450 000 €", "Mais de 450 000 €"];

const label = "mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500";
const field =
  "w-full border-0 border-b border-neutral-300 bg-transparent px-0 py-3 text-[16px] text-[#0A0A0A] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#0A0A0A]";

function Chips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(value === o ? "" : o)}
          className={`border px-3.5 py-2 text-[13px] transition-colors ${
            value === o ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-neutral-300 text-neutral-700 hover:border-[#0A0A0A]"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function VipSignup() {
  const [d, setD] = useState({ nome: "", tel: "", email: "", zona: "", tipo: "", budget: "" });
  const [done, setDone] = useState(false);
  const set = (k) => (v) => setD((x) => ({ ...x, [k]: typeof v === "string" ? v : v.target.value }));
  const nomeOk = d.nome.trim().length >= 2;
  const telOk = d.tel.replace(/\D/g, "").length >= 9;

  const submit = (e) => {
    e.preventDefault();
    if (!nomeOk || !telOk) return;
    const lines = ["Inscrição na Lista VIP (site)", ""];
    if (d.zona) lines.push(`• Zona: ${d.zona}`);
    if (d.tipo) lines.push(`• Tipologia: ${d.tipo}`);
    if (d.budget) lines.push(`• Orçamento: ${d.budget}`);
    lines.push("", `Nome: ${d.nome.trim()}`, `Telemóvel: ${d.tel.trim()}`);
    if (d.email.trim()) lines.push(`Email: ${d.email.trim()}`);
    sendWhatsApp(lines.join("\n"));
    setDone(true);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="border-t border-[#0A0A0A] pt-8"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">Quase lá</p>
            <p className="mt-4 text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#0A0A0A] md:text-[36px]">
              Só falta carregar em enviar.
            </p>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-neutral-600">
              Abrimos o WhatsApp com a sua inscrição já escrita. Assim que a recebermos, fica na lista e passa a receber as casas antes dos portais.
            </p>
            <button type="button" onClick={() => setDone(false)} className="mt-6 text-[13px] text-neutral-500 underline underline-offset-4 hover:text-[#0A0A0A]">
              Corrigir os dados
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={false} exit={{ opacity: 0, y: -10 }} className="grid gap-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <label className={label} htmlFor="vip-nome">Nome *</label>
                <input id="vip-nome" className={field} value={d.nome} onChange={set("nome")} autoComplete="name" placeholder="O seu nome" />
              </div>
              <div>
                <label className={label} htmlFor="vip-tel">Telemóvel *</label>
                <input id="vip-tel" className={field} value={d.tel} onChange={set("tel")} type="tel" inputMode="tel" autoComplete="tel" placeholder="9xx xxx xxx" />
              </div>
            </div>
            <div>
              <label className={label} htmlFor="vip-email">Email (opcional)</label>
              <input id="vip-email" className={field} value={d.email} onChange={set("email")} type="email" autoComplete="email" placeholder="nome@exemplo.pt" />
            </div>
            <div>
              <p className={label}>Zona</p>
              <Chips options={ZONAS} value={d.zona} onChange={set("zona")} />
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className={label}>Tipologia</p>
                <Chips options={TIPOS} value={d.tipo} onChange={set("tipo")} />
              </div>
              <div>
                <p className={label}>Orçamento</p>
                <Chips options={BUDGETS} value={d.budget} onChange={set("budget")} />
              </div>
            </div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[44ch] text-[12px] leading-relaxed text-neutral-500">
                Os seus contactos ficam só com a Qamar, para lhe enviarmos as casas. Veja a{" "}
                <a href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-[#0A0A0A]">política de privacidade</a>.
              </p>
              <button
                type="submit"
                disabled={!nomeOk || !telOk}
                className="btn-lux btn-lux--solid-dark btn-lux--block-mobile disabled:cursor-not-allowed disabled:opacity-40"
              >
                Entrar na lista VIP
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
