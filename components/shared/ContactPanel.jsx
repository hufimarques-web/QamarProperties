"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/site";
import { sendWhatsApp, WA_NUMBER } from "@/lib/contact";

// Painel de contacto: abre a partir do menu ("Contacto") em qualquer página.
// Contactos diretos (WhatsApp, telefone, email, morada) e um formulário curto
// (nome, WhatsApp e mensagem) que abre o WhatsApp da Qamar com a mensagem já escrita.
// Abrir de qualquer sítio: window.dispatchEvent(new Event("open-contact"))
export const openContact = () => window.dispatchEvent(new Event("open-contact"));

const EASE = [0.16, 1, 0.3, 1];
const field =
  "w-full border-0 border-b border-neutral-300 bg-transparent px-0 pb-3 pt-2 text-[16px] text-[#221A16] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#221A16]";
const label = "block text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-600";

export function ContactPanel() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [desk, setDesk] = useState(false); // computador: entra pela direita; telemóvel: sobe de baixo
  const firstRef = useRef(null);

  useEffect(() => {
    const on = () => {
      setDesk(window.matchMedia("(min-width: 768px)").matches);
      setSent(false);
      setOpen(true);
    };
    window.addEventListener("open-contact", on);
    return () => window.removeEventListener("open-contact", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstRef.current?.focus(), 350);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  const nameOk = f.name.trim().length >= 2;
  const phoneOk = f.phone.replace(/\D/g, "").length >= 9;
  const msgOk = f.message.trim().length >= 2;
  const ok = nameOk && phoneOk && msgOk;
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!ok) return;
    sendWhatsApp(`Mensagem do site (contacto)\n\n${f.message.trim()}\n\nNome: ${f.name.trim()}\nWhatsApp: ${f.phone.trim()}`);
    setSent(true);
  };

  const DIRECT = [
    { k: "WhatsApp", v: SITE.phoneDisplay, href: `https://wa.me/${WA_NUMBER}`, external: true },
    { k: "Telefone", v: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    { k: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
    { k: "Morada", v: SITE.addressDisplay },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="contact" className="fixed inset-0 z-[1200]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <button type="button" aria-label="Fechar" className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto bg-white md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[520px]"
            style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
            initial={desk ? { x: "100%" } : { y: "100%" }}
            animate={{ x: 0, y: 0 }}
            exit={desk ? { x: "100%" } : { y: "100%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex min-h-full flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6 md:px-12 md:pt-12">
              <div className="relative flex justify-center text-center">
                <div>
                  <p className={label}>Contacto</p>
                  <h2 id="contact-title" className="mt-4 font-sans text-[34px] font-normal leading-[1.05] tracking-[-0.02em] text-[#221A16] md:text-[44px]">
                    Fale connosco.
                  </h2>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className="absolute -right-2 -top-2 flex size-11 items-center justify-center text-neutral-600 transition-colors hover:text-[#221A16]">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
              <p className="mx-auto mt-4 max-w-sm text-center text-[15px] leading-relaxed text-neutral-600">
                Gestores patrimoniais e parceiros imobiliários na Região de Aveiro. Respondemos no próprio dia útil.
              </p>

              <dl className="mt-8 border-t border-neutral-200">
                {DIRECT.map((d) => (
                  <div key={d.k} className="flex items-baseline justify-between gap-6 border-b border-neutral-200 py-4">
                    <dt className={label}>{d.k}</dt>
                    <dd className="text-right text-[15px] text-[#221A16]">
                      {d.href ? (
                        <a href={d.href} {...(d.external ? { target: "_blank", rel: "noopener" } : {})} className="underline-offset-4 hover:underline">
                          {d.v}
                        </a>
                      ) : (
                        d.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div key="ok" className="mt-10" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                    <p className="text-[22px] font-normal tracking-[-0.01em] text-[#221A16]">Obrigado, {f.name.trim().split(" ")[0]}.</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                      Abrimos o WhatsApp com a sua mensagem já escrita: só tem de carregar em enviar. Se não abriu, escreva-nos para{" "}
                      {SITE.phoneDisplay}.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="mt-10 space-y-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate>
                    <p className={label}>Ou deixe-nos uma mensagem</p>
                    <div>
                      <label htmlFor="ct-name" className={label}>Nome</label>
                      <input ref={firstRef} id="ct-name" autoComplete="name" className={field} value={f.name} onChange={set("name")} placeholder="O seu nome" />
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className={label}>WhatsApp</label>
                      <input id="ct-phone" type="tel" inputMode="tel" autoComplete="tel" className={field} value={f.phone} onChange={set("phone")} placeholder="+351 9xx xxx xxx" />
                    </div>
                    <div>
                      <label htmlFor="ct-msg" className={label}>Mensagem</label>
                      <textarea id="ct-msg" rows={4} className={`${field} resize-none`} value={f.message} onChange={set("message")} placeholder="Como podemos ajudar?" />
                    </div>
                    <button type="submit" disabled={!ok} className="btn-lux btn-lux--solid-dark w-full disabled:cursor-not-allowed disabled:opacity-40">
                      Enviar por WhatsApp
                    </button>
                    <p className="text-[12px] leading-relaxed text-neutral-600">
                      Os seus dados servem só para lhe responder. <a href="/politica-de-privacidade" className="underline underline-offset-4">Política de privacidade</a>.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
