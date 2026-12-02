"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// Topo da página inicial (computador e telemóvel).
// Inspirado no ERA Residence (Awwwards, Site do Mês, imobiliário):
// fotografia real em ecrã inteiro, palavra gigante a branco por cima, o nome do
// sítio inclinado a cruzá-la, um interruptor "De dia / Ao fim do dia" que troca
// a fotografia do canal de Aveiro, e pontos a pulsar sobre a imagem que abrem
// o que fazemos em cada passo.
// Scroll normal (não prende): ao descer, a foto desce mais devagar e o texto sai.

import { SANS } from "./sans";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const EASE = [0.16, 1, 0.3, 1];

const MODES_TMP = {
  dia: {
    label: "De dia",
    src: "/real/aveiro-canal-fachadas.jpg",
    alt: "Fachadas coloridas junto ao Canal Central de Aveiro, de dia",
    pos: "object-[50%_70%]",
    spots: [
      { x: 12, y: 58 },
      { x: 55, y: 62 },
      { x: 86, y: 60 },
    ],
  },
  tarde: {
    label: "Ao fim do dia",
    src: "/real/aveiro-canal-tarde.jpg",
    alt: "Canal Central de Aveiro ao fim do dia, com o céu cor-de-rosa",
    pos: "object-[50%_65%]",
    spots: [
      { x: 18, y: 64 },
      { x: 58, y: 80 },
      { x: 86, y: 58 },
    ],
  },
};

const MODES = { tarde: MODES_TMP.tarde, dia: MODES_TMP.dia };

const SPOTS = [
  { t: "Estudo de mercado", d: "Vendas reais na sua zona, não preços de anúncios." },
  { t: "Fotografia e renders", d: "Mostramos a casa como pode ficar, por nossa conta." },
  { t: "Escritura em 60 dias", d: "Se não vendermos, saímos e fica com todo o material." },
];

const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));
const openSim = () => openSeller({ view: "sim" });

function Spot({ s, info, i, open, setOpen, ready }) {
  const on = open === i;
  return (
    <motion.div
      className="absolute z-20 hidden md:block"
      style={{ left: `${s.x}%`, top: `${s.y}%` }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={ready ? { opacity: 1, scale: 1, left: `${s.x}%`, top: `${s.y}%` } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.9, ease: EASE, delay: ready ? 1.6 + i * 0.15 : 0 }}
    >
      <button
        type="button"
        onMouseEnter={() => setOpen(i)}
        onMouseLeave={() => setOpen(null)}
        onFocus={() => setOpen(i)}
        onBlur={() => setOpen(null)}
        onClick={() => setOpen(on ? null : i)}
        aria-expanded={on}
        aria-label={info.t}
        className="relative -translate-x-1/2 -translate-y-1/2"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
        <span className="relative flex size-9 items-center justify-center rounded-full border border-white/80 bg-white/15 backdrop-blur-md">
          <span className="size-2.5 rounded-full bg-white" />
        </span>
      </button>
      <AnimatePresence>
        {on && (
          <motion.div
            className={`absolute top-1/2 w-[260px] -translate-y-1/2 bg-white p-4 text-left text-[#0A0A0A] shadow-[0_20px_50px_rgba(0,0,0,0.25)] ${
              s.x > 60 ? "right-8" : "left-8"
            }`}
            initial={{ opacity: 0, x: s.x > 60 ? 10 : -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">0{i + 1}</p>
            <p className="mt-1 text-[16px] font-medium">{info.t}</p>
            <p className="mt-1 text-[13px] leading-snug text-neutral-600">{info.d}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function HeroEra({ ready = true }) {
  const ref = useRef(null);
  const [mode, setMode] = useState("tarde");
  const [open, setOpen] = useState(null);
  const m = MODES[mode];

  useEffect(() => {
    Object.values(MODES).forEach((x) => {
      const im = new Image();
      im.src = x.src;
    });
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "20%"]);
  const titleY = useTransform(p, [0, 1], ["0%", "-35%"]);
  const fadeOut = useTransform(p, [0, 0.5], [1, 0]);

  const appear = (delay, y = 24) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 1.1, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      id="hero-desktop"
      data-hide-cta
      className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-[#3d6a8c] text-white"
      style={{ fontFamily: SANS }}
    >
      {/* fotografia (troca de dia / ao fim do dia) */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={{ scale: ready ? 1 : 1.18 }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={m.src}
              src={m.src}
              alt={m.alt}
              className={`absolute inset-0 h-full w-full object-cover ${m.pos}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
          </AnimatePresence>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/60" />
      </motion.div>

      {/* pontos sobre a imagem (computador) */}
      <motion.div className="absolute inset-0" style={{ opacity: fadeOut }}>
        {m.spots.map((s, i) => (
          <Spot key={i} s={s} info={SPOTS[i]} i={i} open={open} setOpen={setOpen} ready={ready} />
        ))}
      </motion.div>

      {/* título gigante + nome do sítio inclinado */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[calc(5.5rem+env(safe-area-inset-top))] z-10 flex flex-col items-center text-center md:top-[14vh]"
        style={{ y: titleY, opacity: fadeOut }}
      >
        <h1 className="sr-only">Qamar Properties, Aveiro. Diga quanto quer receber. Vendemos a sua casa em 60 dias.</h1>
        <div aria-hidden="true" className="relative">
          <span className="block overflow-hidden">
            <motion.span
              className="block font-semibold uppercase leading-[0.8] tracking-[-0.05em] [text-shadow:0_6px_50px_rgba(0,0,0,0.25)]"
              style={{ fontSize: "clamp(92px, 24vw, 400px)" }}
              initial={{ y: "100%" }}
              animate={{ y: ready ? "0%" : "100%" }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
            >
              Qamar
            </motion.span>
          </span>
          <motion.span
            className="absolute -bottom-[0.62em] right-[3%] block font-light italic text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.55)]"
            style={{ fontFamily: SERIF, fontSize: "clamp(46px, 8.5vw, 150px)", rotate: -9 }}
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            animate={ready ? { opacity: 1, y: 0, rotate: -9 } : { opacity: 0, y: 30, rotate: -2 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          >
            Aveiro
          </motion.span>
        </div>

        {/* frase partida em dois, com o interruptor no meio */}
        <motion.div
          className="pointer-events-auto mt-[12vh] flex w-full flex-col items-center gap-5 px-5 md:mt-[14vh] md:flex-row md:justify-between md:gap-8 md:px-[5vw]"
          {...appear(1.2)}
        >
          <p className="text-[22px] font-medium uppercase leading-none tracking-[-0.02em] [text-shadow:0_2px_20px_rgba(0,0,0,0.35)] md:text-[clamp(20px,2.2vw,36px)]">
            Diga quanto quer receber
          </p>
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em]" role="radiogroup" aria-label="Fotografia">
            {Object.entries(MODES).map(([k, v], idx) => (
              <React.Fragment key={k}>
                {idx > 0 && <span className="h-px w-10 bg-white/60" />}
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === k}
                  onClick={() => setMode(k)}
                  className={`py-2 transition-opacity ${mode === k ? "opacity-100" : "opacity-55 hover:opacity-90"}`}
                >
                  {v.label}
                </button>
              </React.Fragment>
            ))}
          </div>
          <p className="text-[22px] font-medium uppercase leading-none tracking-[-0.02em] [text-shadow:0_2px_20px_rgba(0,0,0,0.35)] md:text-[clamp(20px,2.2vw,36px)]">
            Vendemos em 60 dias
          </p>
        </motion.div>
      </motion.div>

      {/* em baixo: ação */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:flex-row md:items-end md:justify-between md:px-[5vw] md:pb-8"
        style={{ opacity: fadeOut }}
      >
        <motion.div className="hidden items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/85 md:flex" {...appear(1.6, 0)}>
          <span className="relative h-8 w-px overflow-hidden bg-white/30">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-white"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Descer
        </motion.div>
        <motion.div className="flex w-full flex-col items-center gap-3 md:w-auto md:flex-row md:gap-6" {...appear(1.5)}>
          <button
            type="button"
            onClick={openSim}
            className="order-2 py-2 text-[13px] text-white/85 underline-offset-4 hover:text-white hover:underline md:order-1"
          >
            Quanto lhe sobra numa venda tradicional?
          </button>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light order-1 w-full md:order-2 md:w-auto">
            Pedir estudo de mercado
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
