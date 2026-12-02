"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useAnimationFrame, useMotionValue } from "framer-motion";
import { SANS } from "./sans";

// Topo branco e tipográfico (estilo estúdios de arquitetura):
// título enorme a preto, e por baixo uma faixa de fotografias reais que desliza
// sozinha devagar; ao fazer scroll a faixa acelera e as fotos sobem e descem.

const EASE = [0.16, 1, 0.3, 1];
const PHOTOS = [
  { src: "/real/aveiro-canal-fachadas.jpg", h: "h-[78%]", label: "Canal Central" },
  { src: "/real/sala-janelas.jpg", h: "h-[100%]", label: "Sala" },
  { src: "/real/costa-nova.jpg", h: "h-[66%]", label: "Costa Nova" },
  { src: "/real/apt-cozinha-mesa.jpg", h: "h-[88%]", label: "Cozinha" },
  { src: "/real/aveiro-canal-tarde.jpg", h: "h-[72%]", label: "Fim do dia" },
  { src: "/real/apt-sala.jpg", h: "h-[94%]", label: "Sala" },
  { src: "/real/aveiro-azulejos.jpg", h: "h-[80%]", label: "Azulejos" },
];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

function Line({ children, delay, ready }) {
  return (
    <span className="block overflow-hidden pb-[0.05em]">
      <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

export function HeroStrip({ ready = true }) {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(p, [0, 1], ["0%", "-25%"]);
  // faixa sem fim: anda sozinha; com o scroll anda mais depressa
  const x = useMotionValue(0);
  const lastP = useRef(0);
  useAnimationFrame((t, dt) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const v = p.get();
    const boost = Math.abs(v - lastP.current) * 4000;
    lastP.current = v;
    let nx = x.get() - (dt / 1000) * (38 + boost);
    if (-nx >= half) nx += half;
    x.set(nx);
  });
  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative flex h-[100svh] min-h-[680px] flex-col overflow-hidden bg-white" style={{ fontFamily: SANS }}>
      <motion.div className="px-5 pt-[calc(6.5rem+env(safe-area-inset-top))] md:px-[4vw] md:pt-[15vh]" style={{ y: titleY }}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="font-medium leading-[0.9] tracking-[-0.06em] text-[#0A0A0A]" style={{ fontSize: "clamp(52px, 8.6vw, 168px)" }}>
            <Line delay={0.25} ready={ready}>Diga quanto</Line>
            <Line delay={0.37} ready={ready}>quer receber.</Line>
          </h1>
          <motion.div className="max-w-[340px] pb-[0.6vw]" {...fade(0.8)}>
            <p className="text-[16px] leading-relaxed text-neutral-600">
              Vendemos a sua casa em Aveiro em 60 dias. Recebe o valor que nos disser, sem comissão a somar.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark">
                Pedir estudo de mercado
              </button>
              <button type="button" onClick={() => openSeller({ view: "sim" })} className="py-2 text-[13px] text-neutral-500 underline-offset-4 hover:text-[#0A0A0A] hover:underline">
                Fazer as contas
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* faixa de fotografias */}
      <motion.div
        className="relative mt-8 flex-1 overflow-hidden pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:mt-[5vh] md:pb-[4vh]"
        initial={{ opacity: 0, y: 60 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
      >
        <motion.div ref={trackRef} className="flex h-full w-max items-end gap-3 md:gap-4" style={{ x }}>
          {[...PHOTOS, ...PHOTOS].map((ph, k) => (
            <figure key={k} className={`group relative w-[62vw] shrink-0 overflow-hidden bg-neutral-100 md:w-[24vw] ${ph.h}`}>
              <img src={ph.src} alt="" loading={k < 4 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <figcaption className="absolute bottom-3 left-3 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{ph.label}</figcaption>
            </figure>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
