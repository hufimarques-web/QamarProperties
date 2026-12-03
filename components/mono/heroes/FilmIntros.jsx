"use client";

import React from "react";
import { motion } from "framer-motion";

// Texto de abertura do topo em vídeo (estilo escolhido: Monumental com o 60 no canto).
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

// Monumental: tudo ao centro, "A SUA CASA" grande em maiúsculas espaçadas, linha fina,
// frase em itálico; no canto, o "60" em contorno como detalhe
function Monument({ ready }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ color: IVORY }}>
      {/* detalhe: o "60" em contorno, no canto, meio cortado pela margem */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[calc(3.5rem+env(safe-area-inset-bottom))] right-0 overflow-hidden md:bottom-[4vh]">
        <motion.div
          className="translate-x-[18%] select-none font-light leading-[0.8] text-transparent"
          style={{ fontFamily: SERIF, fontSize: "clamp(150px, 22vw, 380px)", WebkitTextStroke: "1.2px rgba(244,239,230,0.7)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
        >
          60
        </motion.div>
      </div>
      <motion.p className="text-[10px] uppercase tracking-[0.5em] opacity-80" {...fade(ready, 0.2, 0)}>
        Imobiliária · Aveiro
      </motion.p>
      <div aria-hidden="true" className="mt-6 font-light uppercase leading-[0.9] [text-shadow:0_2px_50px_rgba(0,0,0,0.3)]" style={{ fontFamily: SERIF, fontSize: "clamp(46px, 8.6vw, 168px)", letterSpacing: "0.08em" }}>
        <Rise ready={ready} delay={0.15}>
          A sua casa
        </Rise>
      </div>
      <motion.span className="my-6 block h-px bg-current opacity-50" initial={{ width: 0 }} animate={{ width: ready ? 96 : 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.6 }} />
      <div aria-hidden="true" className="italic leading-none" style={{ fontFamily: SERIF, fontSize: "clamp(26px, 2.8vw, 48px)" }}>
        <Rise ready={ready} delay={0.45}>
          vendida em 60 dias, pelo valor que nos disser.
        </Rise>
      </div>
    </div>
  );
}

export const FILM_INTROS = [{ n: 2, name: "Monumental", C: Monument }];
