"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "carrossel 3D": um anel de fotografias reais a rodar devagar à volta do
// título, como um cilindro visto por dentro. Arrasta-se com o rato ou o dedo;
// o scroll também o faz rodar. Fundo branco, título a preto. Scroll normal.

const EASE = [0.16, 1, 0.3, 1];
const PHOTOS = Array.from({ length: 14 }, (_, k) => `/hero-field/f${k + 1}.jpg`);
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroRing({ ready = true }) {
  const ref = useRef(null);
  const ringRef = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textOpacity = useTransform(p, [0, 0.45], [1, 0]);
  const ringY = useTransform(p, [0, 1], ["0%", "25%"]);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastP = p.get();
    let raf = 0;
    let last = performance.now();
    const start = last;
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const v = p.get();
      vel += (v - lastP) * 900;
      lastP = v;
      if (!dragging) {
        const base = reduced ? 0 : 7; // graus por segundo
        const intro = Math.max(0, 1 - (now - start) / 1800) * 160;
        angle += (base + intro) * dt + vel * dt;
        vel *= 0.94;
      }
      ring.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(-9deg) rotateY(${angle}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const down = (e) => {
      dragging = true;
      lastX = e.clientX;
      vel = 0;
    };
    const move = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      angle += dx * 0.18;
      vel = dx * 6;
    };
    const up = () => (dragging = false);
    const el = ref.current;
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [p]);

  const n = PHOTOS.length;
  const fade = (delay, y = 18) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 1.1, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      id="hero-desktop"
      data-hide-cta
      className="mono-root relative h-[100svh] min-h-[640px] cursor-grab touch-pan-y select-none overflow-hidden bg-white active:cursor-grabbing"
      style={{ fontFamily: SANS }}
    >
      {/* anel de fotografias */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-6vh] top-[38%] flex items-center justify-center [--r:min(70vw,900px)] [--w:min(30vw,260px)] md:top-[40%] md:[--r:min(40vw,760px)] md:[--w:min(15vw,260px)]"
        style={{ perspective: "1600px", perspectiveOrigin: "50% 0%", y: ringY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.1 }}
      >
        <div ref={ringRef} className="relative h-[calc(var(--w)*1.35)] w-[var(--w)]" style={{ transformStyle: "preserve-3d" }}>
          {PHOTOS.map((src, k) => (
            <div
              key={src}
              className="absolute inset-0 overflow-hidden bg-neutral-100 [backface-visibility:hidden]"
              style={{ transform: `rotateY(${(360 / n) * k}deg) translateZ(var(--r))` }}
            >
              <img src={src} alt="" draggable={false} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </motion.div>
      {/* luz: as fotos de lado desvanecem no branco */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18vh] bg-gradient-to-t from-white to-transparent" />

      {/* título */}
      <motion.div className="pointer-events-none relative z-10 flex flex-col items-center px-6 pt-[calc(6.5rem+env(safe-area-inset-top))] text-center md:pt-[14vh]" style={{ opacity: textOpacity }}>
        <motion.p className="text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500" {...fade(0.6, 8)}>
          Imobiliária em Aveiro
        </motion.p>
        <h1 className="mt-5 font-medium leading-[0.98] tracking-[-0.045em] text-[#0A0A0A]" style={{ fontSize: "clamp(40px, 5.2vw, 96px)" }}>
          {["Diga quanto", "quer receber."].map((l, k) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 0.7 + k * 0.12 }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-5 text-[16px] text-neutral-600 md:text-[18px]" {...fade(1.1)}>
          Vendemos a sua casa em 60 dias. Sem comissão a somar.
        </motion.p>
        <motion.div className="pointer-events-auto mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-5" {...fade(1.3)}>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark">
            Pedir estudo de mercado
          </button>
          <button type="button" onClick={() => openSeller({ view: "sim" })} className="py-2 text-[14px] text-neutral-600 underline-offset-4 hover:text-[#0A0A0A] hover:underline">
            Fazer as contas
          </button>
        </motion.div>
      </motion.div>

      <motion.p className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400 md:block" {...fade(1.6, 0)}>
        Arraste para rodar
      </motion.p>
    </section>
  );
}
