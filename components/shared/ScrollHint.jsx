"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Indicador de scroll: aparece quando a pessoa está parada numa cena que ainda tem passos
// (incluindo o topo da página) e esconde-se assim que faz scroll.
// Computador: rato com a roda a mexer + "Scroll". Telemóvel: "Deslize" + seta.
const IDLE_MS = 1400;

export function ScrollHint() {
  const [show, setShow] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    let t;
    const inScene = () => {
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll("[data-scene]")) {
        const r = el.getBoundingClientRect();
        // dentro da cena e ainda antes do último passo
        if (r.top <= 2 && r.bottom > vh + vh * 0.15) return true;
      }
      return false;
    };
    const check = () => {
      const modal = getComputedStyle(document.body).overflow === "hidden";
      const intro = document.body.classList.contains("qamar-intro");
      setShow(!modal && !intro && inScene());
    };
    const onScroll = () => {
      setShow(false);
      clearTimeout(t);
      t = setTimeout(check, IDLE_MS);
    };
    t = setTimeout(check, 2600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="hint"
          aria-hidden="true"
          // posição no wrapper fixo (o transform do framer não pode apagar o centramento)
          className="pointer-events-none fixed bottom-[calc(80px+env(safe-area-inset-bottom))] right-4 z-[950] flex flex-col items-center gap-2 rounded-full bg-black/35 px-3 pb-2.5 pt-3 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md md:bottom-24 md:left-0 md:right-0 md:mx-auto md:w-max"
          style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {touch ? (
            <svg width="14" height="22" viewBox="0 0 14 22" fill="none" className="animate-[hintDown_1.8s_ease-in-out_infinite]">
              <path d="M7 1v18M1 13l6 6 6-6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          ) : (
            <span className="relative block h-8 w-5 rounded-full border border-current">
              <span className="absolute left-1/2 top-1.5 block h-1.5 w-[2px] -translate-x-1/2 rounded-full bg-current animate-[hintWheel_1.8s_ease-in-out_infinite]" />
            </span>
          )}
          <span className="pl-[0.3em] text-[9px] font-medium uppercase tracking-[0.3em]">{touch ? "Deslize" : "Scroll"}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
