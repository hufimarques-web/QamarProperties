"use client";

import React from "react";
import { motion } from "framer-motion";

// Texto de abertura do topo em vídeo (estilo escolhido: Suíço).
// Ocupa o ecrã todo (absolute inset-0) e recebe `ready`.

const EASE = [0.16, 1, 0.3, 1];
const SERIF = "var(--font-serif, 'Cormorant Garamond'), Georgia, serif";
const IVORY = "#F4EFE6";

function Rise({ ready, delay = 0, className = "", children }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: ready ? "0%" : "110%" }}
        transition={{ duration: 1.4, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fade = (ready, delay = 0, y = 10) => ({
  initial: { opacity: 0, y },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
  transition: { duration: 1, ease: EASE, delay },
});

// Suíço: letra sem serifa, maiúsculas grandes e coladas, com etiquetas no topo
function Swiss({ ready }) {
  return (
    <div className="absolute inset-0 px-5 md:px-[4vw]" style={{ color: "#FFFFFF" }}>
      <motion.div className="absolute inset-x-5 top-[calc(5.5rem+env(safe-area-inset-top))] flex justify-between text-[10px] font-medium uppercase tracking-[0.18em] md:inset-x-[4vw] md:top-[16vh] md:text-[11px]" {...fade(ready, 0.3, 0)}>
        <span>Qamar / Aveiro</span>
        <span>Valor líquido</span>
        <span className="hidden md:inline">Escritura em 60 dias</span>
        <span>0 € comissão</span>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-x-5 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] font-semibold uppercase leading-[0.86] md:inset-x-[4vw] md:bottom-[14vh]" style={{ fontSize: "clamp(50px, 9.4vw, 184px)", letterSpacing: "-0.055em" }}>
        <Rise ready={ready} delay={0.12}>
          Diga quanto
        </Rise>
        <Rise ready={ready} delay={0.22}>
          quer receber.
        </Rise>
        <motion.p className="mt-6 max-w-[34ch] text-[13px] font-normal normal-case leading-relaxed tracking-normal text-white/80 md:mt-8 md:text-[15px]" {...fade(ready, 0.6)}>
          Vendemos a sua casa em 60 dias. Estudo de mercado, fotografia e compradores prontos, por nossa conta.
        </motion.p>
      </div>
    </div>
  );
}

export const FILM_INTROS = [{ n: 3, name: "Suíço", C: Swiss }];
