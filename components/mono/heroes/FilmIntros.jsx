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

// Suíço: letra sem serifa, maiúsculas grandes e coladas; no canto, o "+3" em contorno
function Swiss({ ready }) {
  return (
    <div className="absolute inset-0 px-5 md:px-[4vw]" style={{ color: "#FFFFFF" }}>
      {/* detalhe: o "+3" (propostas) em contorno, no canto de cima, meio cortado pela margem */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-[calc(5rem+env(safe-area-inset-top))] overflow-hidden md:top-[12vh]">
        <motion.div
          className="translate-x-[18%] select-none font-light leading-[0.8] text-transparent"
          style={{ fontFamily: SERIF, fontSize: "clamp(150px, 22vw, 380px)", WebkitTextStroke: "1.2px rgba(244,239,230,0.7)" }}
          initial={{ opacity: 0, y: -30 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
        >
          +3
        </motion.div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-5 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] font-semibold uppercase leading-[0.8] md:inset-x-[4vw] md:bottom-[14vh] text-[min(56px,calc((100vw-40px)/7.7))] md:text-[clamp(40px,min(6vw,11vh),112px)]" style={{ letterSpacing: "-0.055em" }}>
        <Rise ready={ready} delay={0.12} className="pt-[0.14em]">
          O comprador
        </Rise>
        {/* telemóvel: três linhas certas (sem a frase partir sozinha a meio) */}
        <Rise ready={ready} delay={0.22} className="pt-[0.14em] md:hidden">
          já vem a
        </Rise>
        <Rise ready={ready} delay={0.32} className="pt-[0.14em] md:hidden">
          caminho.
        </Rise>
        <Rise ready={ready} delay={0.22} className="hidden pt-[0.14em] md:block">
          já vem a caminho.
        </Rise>
        <motion.p className="mt-6 max-w-[34ch] text-[13px] font-normal normal-case leading-relaxed tracking-normal text-white/80 md:mt-8 md:text-[15px]" {...fade(ready, 0.6)}>
          Trazemos à sua porta compradores com crédito já simulado. Mais de 3 propostas em 30 dias, sem comissão a somar.
        </motion.p>
      </div>
    </div>
  );
}

export const FILM_INTROS = [{ n: 3, name: "Suíço", C: Swiss }];
