"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "foto dentro das letras": a palavra QAMAR gigante, recortada, mostra a
// fotografia do canal por dentro. Ao descer (scroll normal, segue o utilizador) a
// palavra cresce até a fotografia encher o ecrã, e entra a frase e a ação.

const EASE = [0.16, 1, 0.3, 1];
const PHOTO = "/real/aveiro-canal-fachadas.jpg";
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroMask({ ready = true }) {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // a palavra cresce a partir do centro até sair do ecrã
  const scale = useTransform(p, [0, 0.6], [1, 28]);
  const wordOpacity = useTransform(p, [0.45, 0.6], [1, 0]);
  const photoOpacity = useTransform(p, [0.4, 0.58], [0, 1]);
  const photoScale = useTransform(p, [0.4, 1], [1.15, 1]);
  const introOpacity = useTransform(p, [0, 0.12], [1, 0]);
  const endOpacity = useTransform(p, [0.62, 0.8], [0, 1]);
  const endY = useTransform(p, [0.62, 0.85], [40, 0]);
  const endEvents = useTransform(p, (v) => (v > 0.62 ? "auto" : "none"));

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[260svh] bg-white" style={{ fontFamily: SANS }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-white">
        {/* fotografia inteira (aparece quando a palavra já está enorme) */}
        <motion.div className="absolute inset-0" style={{ opacity: photoOpacity }}>
          <motion.img src={PHOTO} alt="Fachadas junto ao Canal Central de Aveiro" className="h-full w-full object-cover" style={{ scale: photoScale }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        </motion.div>

        {/* palavra com a foto por dentro */}
        <motion.div className="absolute inset-0 flex items-center justify-center" style={{ scale, opacity: wordOpacity, transformOrigin: "50% 52%" }}>
          <motion.span
            className="select-none font-black uppercase leading-none tracking-[-0.06em]"
            style={{
              fontSize: "clamp(84px, 23vw, 420px)",
              backgroundImage: `url(${PHOTO})`,
              backgroundSize: "cover",
              backgroundPosition: "50% 60%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
            initial={{ opacity: 0, y: 40, letterSpacing: "0.04em" }}
            animate={ready ? { opacity: 1, y: 0, letterSpacing: "-0.06em" } : { opacity: 0, y: 40 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
            aria-hidden="true"
          >
            Qamar
          </motion.span>
        </motion.div>

        {/* texto inicial, à volta da palavra */}
        <motion.div className="pointer-events-none absolute inset-x-0 top-[calc(6.5rem+env(safe-area-inset-top))] flex justify-between px-5 text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500 md:top-[16vh] md:px-[4vw]" style={{ opacity: introOpacity }}>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 1 }}>
            Aveiro · Portugal
          </motion.span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 1.1 }}>
            Imobiliária
          </motion.span>
        </motion.div>
        <motion.div className="absolute inset-x-0 bottom-[calc(6.5rem+env(safe-area-inset-bottom))] flex flex-col items-center px-5 text-center md:bottom-[12vh]" style={{ opacity: introOpacity }}>
          <motion.h1
            className="font-medium leading-[1.05] tracking-[-0.03em] text-[#0A0A0A]"
            style={{ fontSize: "clamp(24px, 2.6vw, 44px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
          >
            Diga quanto quer receber. Vendemos em 60 dias.
          </motion.h1>
          <motion.p className="mt-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 1.6 }}>
            Desça para entrar
            <span className="relative h-6 w-px overflow-hidden bg-neutral-300">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-[#0A0A0A]" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </motion.p>
        </motion.div>

        {/* fim: ação por cima da fotografia */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-white md:px-[5vw] md:pb-[9vh]"
          style={{ opacity: endOpacity, y: endY, pointerEvents: endEvents }}
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-white/75">Aveiro · Valor líquido</p>
          <h2 className="mt-4 font-medium leading-[0.98] tracking-[-0.045em]" style={{ fontSize: "clamp(40px, 6vw, 104px)" }}>
            Diga quanto quer receber.
            <br />
            <span className="text-white/70">Vendemos em 60 dias.</span>
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light">
              Pedir estudo de mercado
            </button>
            <button type="button" onClick={() => openSeller({ view: "sim" })} className="py-2 text-[14px] text-white/85 underline underline-offset-4">
              Quanto lhe sobra numa venda tradicional?
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
