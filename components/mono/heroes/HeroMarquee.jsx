"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useAnimationFrame, useMotionValue } from "framer-motion";
import { SANS } from "./sans";

// Topo "texto a correr": fotografia em ecrã inteiro e, a atravessá-la, uma frase
// gigante que corre sem parar (o scroll acelera-a e inverte o sentido ao subir).
// Em baixo, um cartão branco retangular com a ação. Scroll normal.

const EASE = [0.16, 1, 0.3, 1];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));
const PHRASE = "Diga quanto quer receber — Vendemos em 60 dias — Sem comissão a somar — ";

function Runner({ p, dir = 1, className, style }) {
  const x = useMotionValue(0);
  const trackRef = useRef(null);
  const last = useRef(p.get());
  const sign = useRef(1);
  useAnimationFrame((t, dt) => {
    const el = trackRef.current;
    if (!el) return;
    const v = p.get();
    const dv = v - last.current;
    last.current = v;
    if (dv !== 0) sign.current = dv > 0 ? 1 : -1;
    const speed = 60 + Math.abs(dv) * 30000;
    const half = el.scrollWidth / 2;
    let nx = x.get() - dir * sign.current * speed * (dt / 1000);
    if (nx <= -half) nx += half;
    if (nx > 0) nx -= half;
    x.set(nx);
  });
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} style={style} aria-hidden="true">
      <motion.div ref={trackRef} className="inline-flex" style={{ x }}>
        <span className="pr-[0.3em]">{PHRASE.repeat(2)}</span>
        <span className="pr-[0.3em]">{PHRASE.repeat(2)}</span>
      </motion.div>
    </div>
  );
}

export function HeroMarquee({ ready = true }) {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "20%"]);
  const imgScale = useTransform(p, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[620px] overflow-hidden bg-[#0A0A0A] text-white" style={{ fontFamily: SANS }}>
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <motion.img
          src="/real/sala-janelas.jpg"
          alt="Sala luminosa com janelas grandes"
          className="h-full w-full object-cover"
          style={{ scale: imgScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.4 }}
        />
        <div className="absolute inset-0 bg-black/35" />
      </motion.div>

      <h1 className="sr-only">Diga quanto quer receber. Vendemos a sua casa em Aveiro em 60 dias, sem comissão a somar.</h1>

      {/* duas linhas de texto gigante, em sentidos opostos */}
      <div className="absolute inset-x-0 top-1/2 z-10 -translate-y-[70%] md:-translate-y-1/2">
      <motion.div
        className="font-medium uppercase leading-[0.9] tracking-[-0.04em]"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
      >
        <Runner p={p} dir={1} style={{ fontSize: "clamp(64px, 11vw, 200px)" }} />
        <Runner p={p} dir={-1} className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)]" style={{ fontSize: "clamp(64px, 11vw, 200px)" }} />
      </motion.div>
      </div>

      {/* cartão com a ação */}
      <motion.div
        className="absolute bottom-[calc(6rem+env(safe-area-inset-bottom))] left-5 right-5 z-20 bg-white p-5 text-[#0A0A0A] shadow-[0_24px_70px_rgba(0,0,0,0.3)] md:bottom-[7vh] md:left-auto md:right-[5vw] md:w-[420px] md:p-7"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">Imobiliária em Aveiro</p>
        <p className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.02em]">Recebe o valor que nos disser. Só ganhamos acima dele.</p>
        <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark mt-6 w-full">
          Pedir estudo de mercado
        </button>
        <button type="button" onClick={() => openSeller({ view: "sim" })} className="mt-3 w-full text-center text-[13px] text-neutral-500 underline-offset-4 hover:text-[#0A0A0A] hover:underline">
          Quanto lhe sobra numa venda tradicional?
        </button>
      </motion.div>

      <motion.p
        className="absolute bottom-[7vh] left-[5vw] z-20 hidden max-w-[34ch] text-[15px] leading-relaxed text-white/85 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        Estudo de mercado com vendas reais, fotografia e renders por nossa conta, escritura em 60 dias.
      </motion.p>
    </section>
  );
}
