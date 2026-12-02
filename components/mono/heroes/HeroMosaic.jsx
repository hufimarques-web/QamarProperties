"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "mosaico que abre" (abertura ao estilo das agências premiadas):
// ao abrir, nove fotografias reais entram em grelha, uma a uma; depois a do meio
// abre até encher o ecrã e aparece o título por cima. Só na entrada; o scroll é normal.

const EASE = [0.76, 0, 0.24, 1];
const SOFT = [0.16, 1, 0.3, 1];
const TILES = [
  "/hero-field/f2.jpg",
  "/hero-field/f3.jpg",
  "/hero-field/f9.jpg",
  "/hero-field/f6.jpg",
  "/real/aveiro-canal-tarde.jpg", // centro: a que abre
  "/hero-field/f10.jpg",
  "/hero-field/f7.jpg",
  "/hero-field/f12.jpg",
  "/hero-field/f13.jpg",
];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroMosaic({ ready = true }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setOpen(true), 1900);
    return () => clearTimeout(t);
  }, [ready]);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "18%"]);
  const textOpacity = useTransform(p, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[620px] overflow-hidden bg-white" style={{ fontFamily: SANS }}>
      {/* grelha de entrada */}
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-2 pt-[calc(4.75rem+env(safe-area-inset-top))] md:gap-3 md:p-3 md:pt-[11vh]">
        {TILES.map((src, k) => (
          <motion.div
            key={src}
            className="overflow-hidden bg-neutral-100"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={ready ? { clipPath: "inset(0% 0% 0% 0%)", opacity: open && k !== 4 ? 0 : 1 } : { clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ clipPath: { duration: 0.9, ease: EASE, delay: 0.1 + [0, 0.08, 0.16, 0.24, 0.5, 0.32, 0.4, 0.48, 0.56][k] }, opacity: { duration: 0.6, delay: open ? 0.4 : 0 } }}
          >
            <motion.img
              src={src}
              alt=""
              className="h-full w-full object-cover"
              initial={{ scale: 1.3 }}
              animate={{ scale: ready ? 1 : 1.3 }}
              transition={{ duration: 1.6, ease: SOFT, delay: 0.1 + k * 0.08 }}
            />
          </motion.div>
        ))}
      </div>

      {/* a fotografia do meio abre até ao ecrã inteiro */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ clipPath: "inset(40.7% 33.7% 29.7% 33.7%)" }}
        animate={{ clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(40.7% 33.7% 29.7% 33.7%)", opacity: open ? 1 : 0 }}
        transition={{ clipPath: { duration: 1.4, ease: EASE }, opacity: { duration: 0.01 } }}
      >
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <motion.img
            src="/real/aveiro-canal-tarde.jpg"
            alt="Canal Central de Aveiro ao fim do dia"
            className="h-full w-full object-cover"
            initial={{ scale: 1.35 }}
            animate={{ scale: open ? 1.02 : 1.35 }}
            transition={{ duration: 2.2, ease: SOFT }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25" />
        </motion.div>
      </motion.div>

      {/* título e ação */}
      <motion.div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-white md:px-[5vw] md:pb-[9vh]" style={{ opacity: textOpacity }}>
        <h1 className="font-medium leading-[0.95] tracking-[-0.05em]" style={{ fontSize: "clamp(44px, 7.4vw, 132px)" }}>
          {["Diga quanto", "quer receber."].map((l, k) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: open ? "0%" : "110%" }} transition={{ duration: 1.1, ease: SOFT, delay: 0.7 + k * 0.12 }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: SOFT, delay: 1.1 }}
        >
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light">
            Pedir estudo de mercado
          </button>
          <p className="text-[15px] text-white/85">Vendemos em 60 dias. Sem comissão a somar.</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
