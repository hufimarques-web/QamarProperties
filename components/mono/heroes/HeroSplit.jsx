"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FirstStep } from "../Conversion";
import { SANS } from "./sans";

// Topo dividido (estilo editorial / Aesop / Sotheby's):
// à esquerda, branco com o título a preto e o primeiro passo do formulário;
// à direita, fotografias reais altas que se revelam de baixo para cima, uma a uma.

const EASE = [0.16, 1, 0.3, 1];
const SLIDE_MS = 4800;
const SLIDES = [
  { src: "/real/aveiro-canal-fachadas.jpg", where: "Canal Central, Aveiro", pos: "object-[62%_50%]" },
  { src: "/real/sala-janelas.jpg", where: "Interior", pos: "object-center" },
  { src: "/real/costa-nova.jpg", where: "Costa Nova, Ílhavo", pos: "object-center" },
  { src: "/real/apt-sala.jpg", where: "Interior", pos: "object-center" },
];

function Line({ children, delay, ready }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

export function HeroSplit({ ready = true }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      setPrev(i);
      setI((n) => (n + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, ready]);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "15%"]);
  const s = SLIDES[i];
  const fade = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative bg-white md:h-[100svh] md:min-h-[680px]" style={{ fontFamily: SANS }}>
      <div className="flex h-full flex-col-reverse md:grid md:grid-cols-12">
        {/* texto */}
        <div className="flex flex-col justify-between px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 md:col-span-6 md:px-[5vw] md:pb-[6vh] md:pt-[16vh]">
          <div>
            <motion.p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500" {...fade(0.3)}>
              <span className="size-1.5 rounded-full bg-[#0A0A0A]" /> Imobiliária em Aveiro
            </motion.p>
            <h1 className="mt-6 font-medium leading-[0.94] tracking-[-0.05em] text-[#0A0A0A]" style={{ fontSize: "clamp(46px, 6.2vw, 112px)" }}>
              <Line delay={0.35} ready={ready}>Diga quanto</Line>
              <Line delay={0.47} ready={ready}>quer receber.</Line>
              <Line delay={0.59} ready={ready}>
                <span className="text-neutral-400">Vendemos em 60 dias.</span>
              </Line>
            </h1>
            <motion.p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-neutral-600 md:text-[17px]" {...fade(0.9)}>
              Recebe o valor que nos disser, sem comissão a descontar. Só ganhamos com o que vendermos acima dele.
            </motion.p>
          </div>
          <motion.div className="mt-10 max-w-[460px] border border-neutral-200 p-5 md:mt-0 md:p-6" {...fade(1.1)}>
            <FirstStep />
          </motion.div>
        </div>

        {/* fotografias */}
        <div className="relative h-[58svh] overflow-hidden bg-neutral-100 md:col-span-6 md:h-full">
          <motion.div className="absolute inset-0" style={{ y: imgY }}>
            {SLIDES.map((sl, k) => {
              const on = k === i;
              const under = k === prev;
              return (
                <motion.div
                  key={sl.src + k}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ clipPath: on || under ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                  transition={on ? { duration: 1.3, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
                  style={{ zIndex: on ? 3 : under ? 2 : 1 }}
                >
                  <motion.img
                    src={sl.src}
                    alt=""
                    className={`h-full w-full object-cover ${sl.pos}`}
                    initial={false}
                    animate={{ scale: on ? 1 : 1.2 }}
                    transition={on ? { duration: 2.6, ease: EASE } : { duration: 0, delay: 1.4 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
          <motion.div
            className="absolute inset-0 z-[50] bg-white"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: ready ? 0 : 1 }}
            style={{ originY: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          />
          <div className="absolute bottom-0 left-0 z-[60] flex items-center gap-4 bg-white px-5 py-4 text-[12px] font-medium tabular-nums text-[#0A0A0A]">
            <span>{String(i + 1).padStart(2, "0")}</span>
            <span className="relative h-px w-12 overflow-hidden bg-neutral-200">
              <motion.span key={i} className="absolute inset-y-0 left-0 bg-[#0A0A0A]" initial={{ width: "0%" }} animate={{ width: ready ? "100%" : "0%" }} transition={{ duration: SLIDE_MS / 1000, ease: "linear" }} />
            </span>
            <span className="text-neutral-400">{String(SLIDES.length).padStart(2, "0")}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={s.where + i} className="ml-2 font-normal text-neutral-600" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
                {s.where}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
