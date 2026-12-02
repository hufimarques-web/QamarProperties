"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FirstStep } from "./Conversion";

// Topo da página inicial (computador e telemóvel).
// Inspirado nos sites imobiliários premiados na Awwwards (Casa Momo, Made Good):
// fotografia real a ocupar o ecrã, título grande em baixo à esquerda, etiqueta
// pequena do sítio, e a ação em baixo à direita. As fotos passam sozinhas, com
// uma barra fina por foto que enche enquanto ela está à vista.
// Não prende o scroll: ao descer, a foto afasta-se devagar e o texto sai.

export const SANS = "Inter, system-ui, -apple-system, sans-serif";
const EASE = [0.16, 1, 0.3, 1];
const SLIDE_MS = 6500;

const SLIDES = [
  { src: "/real/aveiro-canal-fachadas.jpg", alt: "Fachadas junto ao Canal Central de Aveiro", place: "Aveiro", where: "Canal Central" },
  { src: "/real/costa-nova.jpg", alt: "Casas às riscas da Costa Nova", place: "Ílhavo", where: "Costa Nova" },
  { src: "/real/apt-sala.jpg", alt: "Sala de um apartamento luminoso", place: "Região de Aveiro", where: "Interior" },
];

const openSim = () => window.dispatchEvent(new CustomEvent("open-investment-form", { detail: { view: "sim" } }));
const openSeller = () => window.dispatchEvent(new CustomEvent("open-investment-form", { detail: {} }));

// linhas do título: cada uma sobe de trás de uma máscara
function Line({ children, delay, ready }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={ready ? { y: "0%" } : { y: "105%" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function MonoHero({ ready = true }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  // passa à foto seguinte (pára se o separador estiver escondido)
  useEffect(() => {
    if (!ready || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, ready, paused]);
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  // pré-carrega as fotos seguintes
  useEffect(() => {
    SLIDES.forEach((s) => {
      const im = new Image();
      im.src = s.src;
    });
  }, []);

  // ao descer: a foto afasta-se devagar e o texto sobe e desaparece
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "18%"]);
  const textY = useTransform(p, [0, 1], ["0%", "-30%"]);
  const textOpacity = useTransform(p, [0, 0.55], [1, 0]);

  const s = SLIDES[i];

  return (
    <section
      ref={ref}
      id="hero-desktop"
      data-hide-cta
      className="mono-root relative h-[100svh] min-h-[620px] overflow-hidden bg-[#0A0A0A] text-white"
      style={{ fontFamily: SANS }}
    >
      {/* Fotos: troca cruzada com zoom lento */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={s.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <motion.img
              src={s.src}
              alt={s.alt}
              className="h-full w-full object-cover"
              initial={{ scale: ready ? 1.12 : 1.18 }}
              animate={{ scale: ready ? 1 : 1.18 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>
        {/* leitura do texto: escurece em baixo e um pouco em cima (barra) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/55 via-black/15 to-transparent md:block" />
      </motion.div>

      <motion.div className="relative z-10 flex h-full flex-col justify-end px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[7vh]" style={{ y: textY, opacity: textOpacity }}>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-[1000px]">
            {/* etiqueta do sítio da foto */}
            <motion.div
              className="mb-6 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <span className="size-1.5 rounded-full bg-white" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={s.where}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                >
                  {s.place} · {s.where}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <h1 className="font-medium leading-[0.95] tracking-[-0.045em] [text-shadow:0_2px_30px_rgba(0,0,0,0.25)]" style={{ fontSize: "clamp(44px, 7vw, 124px)" }}>
              <Line delay={0.2} ready={ready}>Diga quanto</Line>
              <Line delay={0.32} ready={ready}>quer receber.</Line>
              <Line delay={0.44} ready={ready}>
                <span className="text-white/70">Vendemos em 60 dias.</span>
              </Line>
            </h1>

            {/* telemóvel: botões (o cartão do primeiro passo fica para o computador) */}
            <motion.div
              className="mt-8 flex flex-col gap-3 md:hidden"
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            >
              <button type="button" onClick={openSeller} className="btn-lux btn-lux--solid-light w-full">
                Pedir estudo de mercado
              </button>
              <button type="button" onClick={openSim} className="py-2 text-[14px] text-white/80 underline underline-offset-4">
                Quanto lhe sobra numa venda tradicional?
              </button>
            </motion.div>

            <motion.button
              type="button"
              onClick={openSim}
              className="mt-7 hidden items-center gap-3 text-[14px] text-white/85 transition-colors hover:text-white md:inline-flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <span className="border-b border-white/50 pb-0.5">Quanto lhe sobra numa venda tradicional? Fazer as contas</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          </div>

          {/* computador: primeiro passo do formulário */}
          <motion.div
            className="hidden w-[min(380px,30vw)] shrink-0 bg-white p-6 text-[#0A0A0A] shadow-[0_24px_70px_rgba(0,0,0,0.28)] md:block"
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.8 }}
          >
            <FirstStep />
          </motion.div>
        </div>

        {/* barras das fotos: uma por foto, a atual enche; clicar salta para ela */}
        <motion.div
          className="mt-10 grid grid-cols-3 gap-3 md:mt-[6vh] md:max-w-[520px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {SLIDES.map((sl, k) => (
            <button
              key={sl.src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Ver foto: ${sl.where}`}
              className="group py-2 text-left"
            >
              <span className="relative block h-[2px] w-full overflow-hidden bg-white/25">
                <motion.span
                  key={k === i ? `on-${i}` : `off-${k}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: k < i ? "100%" : "0%" }}
                  animate={{ width: k === i && ready && !paused ? "100%" : k < i ? "100%" : "0%" }}
                  transition={k === i ? { duration: SLIDE_MS / 1000, ease: "linear" } : { duration: 0 }}
                />
              </span>
              <span className={`mt-2 hidden text-[11px] uppercase tracking-[0.16em] transition-colors md:block ${k === i ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                {sl.where}
              </span>
            </button>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
