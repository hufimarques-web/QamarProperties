"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useAnimationFrame,
  useMotionValue,
  useVelocity,
  useSpring,
} from "framer-motion";
import { SANS } from "./sans";

// Topo "texto a correr": fotografias reais em ecrã inteiro, a trocar devagar, e a
// atravessá-las uma frase gigante que corre sem parar, com pequenas fotografias
// entre as frases. O scroll acelera-a, inclina-a e inverte o sentido ao subir.
// À direita, um cartão branco com a ação e o nome do sítio da fotografia.

const EASE = [0.16, 1, 0.3, 1];
const CUT = [0.76, 0, 0.24, 1];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

const SLIDES = [
  { img: "/real/sala-janelas.jpg", place: "Sala com vista, Aveiro" },
  { img: "/real/aveiro-canal-tarde.jpg", place: "Canal Central, Aveiro" },
  { img: "/real/apt-sala.jpg", place: "Apartamento T2, Glória" },
  { img: "/real/costa-nova.jpg", place: "Costa Nova, Ílhavo" },
];
const SLIDE_MS = 6500;

const WORDS = ["Diga quanto quer receber", "Vendemos em 60 dias", "Sem comissão a somar"];
const THUMBS = ["/hero-field/f3.jpg", "/hero-field/f7.jpg", "/hero-field/f11.jpg"];

function Sequence() {
  return (
    <span className="inline-flex items-center">
      {WORDS.map((w, k) => (
        <span key={w} className="inline-flex items-center">
          <span>{w}</span>
          <span className="mx-[0.28em] inline-block h-[0.62em] w-[1.05em] overflow-hidden align-middle">
            <img src={THUMBS[k]} alt="" className="h-full w-full object-cover" draggable={false} />
          </span>
        </span>
      ))}
    </span>
  );
}

function Runner({ p, dir = 1, base = 55, className = "", style, children }) {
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
    const speed = base + Math.min(2400, Math.abs(dv) * 30000);
    const half = el.scrollWidth / 2;
    let nx = x.get() - dir * sign.current * speed * (dt / 1000);
    if (nx <= -half) nx += half;
    if (nx > 0) nx -= half;
    x.set(nx);
  });
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} style={style} aria-hidden="true">
      <motion.div ref={trackRef} className="inline-flex" style={{ x }}>
        <span className="inline-flex">{children}{children}</span>
        <span className="inline-flex">{children}{children}</span>
      </motion.div>
    </div>
  );
}

export function HeroMarquee({ ready = true }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, ready]);

  const { scrollYProgress: p, scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "22%"]);
  const textY = useTransform(p, [0, 1], ["0%", "-60%"]);
  const fadeOut = useTransform(p, [0, 0.6], [1, 0]);
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skew = useTransform(vel, [-2500, 0, 2500], [7, 0, -7], { clamp: true });

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-[#0A0A0A] text-white" style={{ fontFamily: SANS }}>
      {/* fotografias: abrem de baixo para cima ao entrar e trocam devagar */}
      <motion.div
        className="absolute inset-0"
        style={{ y: imgY }}
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: ready ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.5, ease: CUT, delay: 0.1 }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.img
              src={SLIDES[i].img}
              alt={SLIDES[i].place}
              className="h-full w-full object-cover"
              initial={{ scale: 1.16 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
      </motion.div>

      <h1 className="sr-only">Diga quanto quer receber. Vendemos a sua casa em Aveiro em 60 dias, sem comissão a somar.</h1>

      {/* frase gigante a correr */}
      <div className="absolute inset-x-0 top-[44%] z-10 -translate-y-1/2 md:top-1/2">
      <motion.div style={{ y: textY, opacity: fadeOut }}>
        <motion.div style={{ skewX: skew }}>
          <motion.div
            className="font-medium leading-[0.92] tracking-[-0.045em]"
            initial={{ opacity: 0, y: 60 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.7 }}
          >
            <Runner p={p} dir={1} base={60} style={{ fontSize: "clamp(68px, 10.5vw, 196px)" }}>
              <Sequence />
            </Runner>
            <Runner
              p={p}
              dir={-1}
              base={40}
              className="mt-[0.04em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.75)]"
              style={{ fontSize: "clamp(68px, 10.5vw, 196px)" }}
            >
              <Sequence />
            </Runner>
          </motion.div>
        </motion.div>
      </motion.div>
      </div>

      {/* linha de cima: marca e contagem */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-[calc(5.5rem+env(safe-area-inset-top))] z-20 md:top-[15vh]" style={{ opacity: fadeOut }}>
      <motion.div
        className="flex items-center justify-between px-5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/80 md:px-[5vw]"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.3, duration: 1 }}
      >
        <span>Imobiliária · Aveiro</span>
        <span className="tabular-nums">
          {String(i + 1).padStart(2, "0")} <span className="text-white/45">/ {String(SLIDES.length).padStart(2, "0")}</span>
        </span>
      </motion.div>
      </motion.div>

      {/* em baixo à esquerda: os três passos */}
      <motion.ul
        className="absolute bottom-[7vh] left-[5vw] z-20 hidden gap-10 text-[13px] text-white/85 md:flex"
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ delay: 1.4, duration: 1, ease: EASE }}
      >
        {[
          ["01", "Estudo de mercado", "com vendas reais"],
          ["02", "Fotografia e renders", "por nossa conta"],
          ["03", "Escritura", "em 60 dias"],
        ].map(([n, a, b]) => (
          <li key={n} className="border-t border-white/40 pt-3">
            <span className="block text-[11px] tabular-nums text-white/55">{n}</span>
            <span className="mt-1 block font-medium text-white">{a}</span>
            <span className="block">{b}</span>
          </li>
        ))}
      </motion.ul>

      {/* cartão com a ação */}
      <motion.div
        className="absolute bottom-[calc(6rem+env(safe-area-inset-bottom))] left-5 right-5 z-20 bg-white text-[#0A0A0A] shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:bottom-[7vh] md:left-auto md:right-[5vw] md:w-[400px]"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: ready ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.1, ease: CUT, delay: 1.1 }}
      >
        {/* tempo da fotografia */}
        <div className="h-[2px] w-full bg-neutral-200">
          <motion.div
            key={`bar-${i}`}
            className="h-full bg-[#0A0A0A]"
            initial={{ width: "0%" }}
            animate={{ width: ready ? "100%" : "0%" }}
            transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
          />
        </div>
        <div className="p-5 md:p-7">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            <span className="whitespace-nowrap">Valor líquido</span>
            <span className="relative hidden h-[1.2em] overflow-hidden whitespace-nowrap sm:block text-right normal-case tracking-normal">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={i}
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {SLIDES[i].place}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <p className="mt-3 text-[19px] font-medium leading-[1.2] tracking-[-0.02em] sm:mt-4 sm:text-[22px] md:text-[24px]">
            Recebe o valor que nos disser. Só ganhamos acima dele.
          </p>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark mt-5 w-full sm:mt-6">
            Pedir estudo de mercado
          </button>
          <button
            type="button"
            onClick={() => openSeller({ view: "sim" })}
            className="mt-3 w-full text-center text-[13px] text-neutral-500 underline-offset-4 hover:text-[#0A0A0A] hover:underline"
          >
            Quanto lhe sobra numa venda tradicional?
          </button>
        </div>
      </motion.div>
    </section>
  );
}
