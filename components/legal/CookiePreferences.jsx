"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Aviso e preferências de cookies (RGPD e Lei n.º 41/2004).
// O site só usa armazenamento essencial; estatística e marketing ficam desligados
// até a pessoa os aceitar. A escolha fica guardada neste navegador.
// Abrir a partir de qualquer sítio: window.dispatchEvent(new Event("open-cookie-preferences"))

const KEY = "qamar-cookies";
const EASE = [0.16, 1, 0.3, 1];

export const openCookiePreferences = () => window.dispatchEvent(new Event("open-cookie-preferences"));

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch (e) {
    return null;
  }
}

function Toggle({ label, text, checked, onChange, disabled }) {
  return (
    <label className={`flex items-start justify-between gap-6 border-t border-neutral-200 py-4 ${disabled ? "opacity-70" : "cursor-pointer"}`}>
      <span>
        <span className="block text-[14px] font-medium text-[#0A0A0A]">{label}</span>
        <span className="mt-1 block text-[13px] leading-relaxed text-neutral-500">{text}</span>
      </span>
      <input
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 accent-[#0A0A0A]"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </label>
  );
}

export function CookiePreferences() {
  const [banner, setBanner] = useState(false);
  const [panel, setPanel] = useState(false);
  const [stats, setStats] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = read();
    if (saved) {
      setStats(!!saved.stats);
      setMarketing(!!saved.marketing);
    } else {
      // aparece depois do primeiro scroll (ou ao fim de 15 s), para não tapar o topo do site
      const show = () => {
        setBanner(true);
        window.removeEventListener("scroll", onScroll);
      };
      const onScroll = () => {
        if (window.scrollY > window.innerHeight * 0.3) show();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      const t = setTimeout(show, 15000);
      return () => {
        clearTimeout(t);
        window.removeEventListener("scroll", onScroll);
      };
    }
  }, []);

  useEffect(() => {
    const open = () => {
      const saved = read();
      setStats(!!saved?.stats);
      setMarketing(!!saved?.marketing);
      setPanel(true);
    };
    window.addEventListener("open-cookie-preferences", open);
    return () => window.removeEventListener("open-cookie-preferences", open);
  }, []);

  const save = (choice) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...choice, essential: true, date: new Date().toISOString() }));
    } catch (e) {}
    setBanner(false);
    setPanel(false);
  };

  return (
    <AnimatePresence>
      {(banner || panel) && (
        <motion.div
          key="cookies"
          role="dialog"
          aria-modal={panel ? "true" : undefined}
          aria-label="Preferências de cookies"
          className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-[1500] mx-auto max-w-[440px] border border-black/[0.08] bg-white p-4 shadow-[0_20px_60px_rgba(0,0,0,0.18)] md:bottom-6 md:left-6 md:right-auto md:mx-0 md:p-5"
          style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">Cookies</p>
          <p className="mt-2 text-[14px] leading-relaxed text-neutral-700">
            Usamos apenas o essencial para o site funcionar. Estatística e marketing só com a sua autorização.{" "}
            <a href="/politica-de-cookies" className="underline underline-offset-4 hover:text-black">
              Política de cookies
            </a>
            .
          </p>

          {panel && (
            <div className="mt-4">
              <Toggle label="Essenciais" text="Necessários para o site e os formulários funcionarem. Sempre ativos." checked disabled />
              <Toggle label="Estatística" text="Ajudam-nos a perceber como o site é usado, de forma agregada." checked={stats} onChange={setStats} />
              <Toggle label="Marketing" text="Permitem mostrar campanhas relevantes noutros sites." checked={marketing} onChange={setMarketing} />
            </div>
          )}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            {panel ? (
              <button type="button" onClick={() => save({ stats, marketing })} className="btn-lux btn-lux--solid-dark btn-lux--no-arrow min-h-[44px] flex-1 px-5 text-[10px]">
                Guardar escolhas
              </button>
            ) : (
              <button type="button" onClick={() => save({ stats: true, marketing: true })} className="btn-lux btn-lux--solid-dark btn-lux--no-arrow min-h-[44px] flex-1 px-5 text-[10px]">
                Aceitar todos
              </button>
            )}
            <button type="button" onClick={() => save({ stats: false, marketing: false })} className="btn-lux btn-lux--ghost-dark btn-lux--no-arrow min-h-[44px] flex-1 px-5 text-[10px]">
              Só essenciais
            </button>
            {!panel && (
              <button type="button" onClick={() => setPanel(true)} className="min-h-[44px] px-3 text-[13px] text-neutral-500 underline-offset-4 hover:text-black hover:underline">
                Preferências
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
