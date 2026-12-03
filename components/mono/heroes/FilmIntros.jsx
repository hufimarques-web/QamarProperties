"use client";

import React from "react";
import { motion } from "framer-motion";

// Estilos de texto para o topo em vídeo (só a abertura muda; o vídeo, a passagem e o
// fecho são iguais). Cada um ocupa o ecrã todo (absolute inset-0) e recebe `ready`.
// Para comparar: abrir o site com ?estilo=1 … ?estilo=6 (aparece uma barra para trocar).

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

// 1 · Editorial: serifa em baixo à esquerda, segunda linha em itálico (o atual)
function Editorial({ ready }) {
  return (
    <div className="absolute inset-x-0 bottom-0 px-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[16vh]" style={{ color: IVORY }}>
      <motion.p className="mb-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.38em] md:mb-6" {...fade(ready, 0.25, 0)}>
        <span className="h-px w-10 bg-current opacity-60" />
        Capítulo 01 — A casa
      </motion.p>
      <div aria-hidden="true" className="leading-[0.92] [text-shadow:0_2px_40px_rgba(0,0,0,0.28)]" style={{ fontFamily: SERIF, fontSize: "clamp(52px, 7.2vw, 136px)", letterSpacing: "-0.012em" }}>
        <Rise ready={ready} delay={0.15} className="font-light">
          A sua casa,
        </Rise>
        <Rise ready={ready} delay={0.27} className="font-normal italic md:pl-[0.6em]">
          vendida em<br className="md:hidden" /> 60 dias.
        </Rise>
      </div>
      <motion.div className="mt-7 flex max-w-[40ch] flex-col gap-5 md:mt-9" {...fade(ready, 0.55)}>
        <span className="h-px w-12 bg-current opacity-40" />
        <p className="text-[13px] font-light leading-[1.75] opacity-80 md:text-[15px]">
          A Qamar vende a sua casa pelo valor líquido que nos disser. Estudo de mercado, fotografia e compradores prontos, sem comissão a somar.
        </p>
      </motion.div>
    </div>
  );
}

// 2 · Monumental: tudo ao centro, palavra grande em maiúsculas espaçadas e uma linha fina
function Monument({ ready }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ color: IVORY }}>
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

// 3 · Suíço: letra sem serifa, maiúsculas grandes e coladas, com etiquetas nos cantos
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

// 4 · Painel: cartão creme à esquerda por cima do vídeo, como uma ficha de imóvel
function Panel({ ready }) {
  return (
    <div className="absolute inset-0 flex items-end p-4 pb-[calc(5rem+env(safe-area-inset-bottom))] md:items-center md:p-[4vw]">
      <motion.div
        className="w-full max-w-[520px] bg-[#F5F3EE]/95 p-7 text-[#1A1714] backdrop-blur-md md:p-12"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: ready ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.p className="text-[10px] uppercase tracking-[0.38em] text-[#6B645C]" {...fade(ready, 0.6, 0)}>
          Qamar · Imobiliária em Aveiro
        </motion.p>
        <div aria-hidden="true" className="mt-5 leading-[0.98]" style={{ fontFamily: SERIF, fontSize: "clamp(40px, 4.4vw, 72px)" }}>
          <Rise ready={ready} delay={0.55} className="font-light">
            Diga quanto
          </Rise>
          <Rise ready={ready} delay={0.65} className="italic">
            quer receber.
          </Rise>
        </div>
        <motion.div className="mt-7 grid grid-cols-3 border-t border-[#1A1714]/15 pt-5 text-[11px] text-[#6B645C]" {...fade(ready, 0.85)}>
          <span>
            <b className="block text-[22px] font-light text-[#1A1714]" style={{ fontFamily: SERIF }}>
              60
            </b>
            dias
          </span>
          <span>
            <b className="block text-[22px] font-light text-[#1A1714]" style={{ fontFamily: SERIF }}>
              0 €
            </b>
            comissão
          </span>
          <span>
            <b className="block text-[22px] font-light text-[#1A1714]" style={{ fontFamily: SERIF }}>
              100%
            </b>
            por escrito
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

// 5 · Número: "60" gigante em contorno por trás, frase pequena por cima
function Numeral({ ready }) {
  return (
    <div className="absolute inset-0" style={{ color: IVORY }}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3vw] top-[18vh] select-none font-light leading-[0.8] text-transparent md:right-[4vw] md:top-[14vh]"
        style={{ fontFamily: SERIF, fontSize: "clamp(220px, 40vw, 640px)", WebkitTextStroke: "1.5px rgba(244,239,230,0.8)" }}
        initial={{ opacity: 0, x: 60 }}
        animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.1 }}
      >
        60
      </motion.div>
      <div className="absolute bottom-0 left-0 px-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[16vh]">
        <motion.p className="text-[10px] uppercase tracking-[0.38em] opacity-80" {...fade(ready, 0.3, 0)}>
          Dias, do estudo à escritura
        </motion.p>
        <div aria-hidden="true" className="mt-5 max-w-[12ch] leading-[0.98] [text-shadow:0_2px_40px_rgba(0,0,0,0.3)]" style={{ fontFamily: SERIF, fontSize: "clamp(44px, 5.4vw, 104px)" }}>
          <Rise ready={ready} delay={0.2} className="font-light">
            Diga quanto
          </Rise>
          <Rise ready={ready} delay={0.3} className="italic">
            quer receber.
          </Rise>
        </div>
        <motion.p className="mt-6 max-w-[36ch] text-[13px] font-light leading-[1.75] opacity-80 md:text-[15px]" {...fade(ready, 0.6)}>
          Vendemos a sua casa pelo valor líquido que nos disser, sem comissão a somar.
        </motion.p>
      </div>
    </div>
  );
}

// 6 · Monumental + 60: o "60" gigante em contorno ao centro, por trás, e por cima
// "A SUA CASA" em maiúsculas espaçadas com a frase em itálico (junta o 2 e o 5)
function MonumentNumeral({ ready }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ color: IVORY }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center pb-[6vh]">
      <motion.div
        className="select-none font-light leading-[0.8] text-transparent"
        style={{ fontFamily: SERIF, fontSize: "clamp(300px, 52vw, 860px)", WebkitTextStroke: "1.5px rgba(244,239,230,0.75)" }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.08 }}
        transition={{ duration: 2, ease: EASE, delay: 0.1 }}
      >
        60
      </motion.div>
      </div>
      <motion.p className="relative text-[10px] uppercase tracking-[0.5em] opacity-80" {...fade(ready, 0.3, 0)}>
        Imobiliária · Aveiro
      </motion.p>
      <div aria-hidden="true" className="relative mt-6 font-light uppercase leading-[0.9] [text-shadow:0_2px_50px_rgba(0,0,0,0.35)]" style={{ fontFamily: SERIF, fontSize: "clamp(46px, 8.6vw, 168px)", letterSpacing: "0.08em" }}>
        <Rise ready={ready} delay={0.2}>
          A sua casa
        </Rise>
      </div>
      <motion.span className="relative my-6 block h-px bg-current opacity-50" initial={{ width: 0 }} animate={{ width: ready ? 96 : 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.7 }} />
      <div aria-hidden="true" className="relative italic leading-tight [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]" style={{ fontFamily: SERIF, fontSize: "clamp(26px, 2.8vw, 48px)" }}>
        <Rise ready={ready} delay={0.5}>
          vendida em 60 dias, pelo valor que nos disser.
        </Rise>
      </div>
    </div>
  );
}

export const FILM_INTROS = [
  { n: 1, name: "Editorial", C: Editorial },
  { n: 2, name: "Monumental", C: Monument },
  { n: 3, name: "Suíço", C: Swiss },
  { n: 4, name: "Painel", C: Panel },
  { n: 5, name: "Número", C: Numeral },
  { n: 6, name: "Monumental + 60", C: MonumentNumeral },
];
