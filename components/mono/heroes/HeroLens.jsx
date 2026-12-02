"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "janela": página branca com o título gigante a preto. Uma janela retangular
// segue o rato (ou passeia sozinha no telemóvel) e, por dentro dela, vê-se a
// fotografia e o mesmo título a branco. Ao descer, a janela abre até encher o ecrã.

const EASE = [0.16, 1, 0.3, 1];
const WORD = "/logo/qamar-word.png"; // "QAMAR" recortado do logótipo
const PHOTO = "/real/sala-janelas.jpg";
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

function Content({ dark, ready }) {
  const c = dark ? "text-white" : "text-[#0A0A0A]";
  const sub = dark ? "text-white/80" : "text-neutral-500";
  return (
    <div className={`absolute inset-0 flex flex-col justify-between px-5 pb-[calc(10.5rem+env(safe-area-inset-bottom))] pt-[calc(2.5rem+env(safe-area-inset-top))] md:px-[5vw] md:pb-[8vh] md:pt-[6vh] ${c}`}>
      <div className={`flex justify-between text-[11px] font-medium uppercase tracking-[0.22em] ${sub}`}>
        <span>Imobiliária · Aveiro</span>
        <span className="hidden md:inline">Valor líquido · 60 dias</span>
      </div>
      {!dark && <h1 className="sr-only">Qamar Properties. Diga quanto quer receber: vendemos a sua casa em Aveiro em 60 dias.</h1>}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="block overflow-hidden">
          <motion.span
            className="block bg-current"
            style={{
              width: "clamp(280px, 62vw, 1040px)",
              aspectRatio: "522 / 144",
              WebkitMaskImage: `url(${WORD})`,
              maskImage: `url(${WORD})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
            }}
            role="img"
            aria-label="Qamar"
            initial={{ y: "105%" }}
            animate={{ y: ready ? "0%" : "105%" }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.3 }}
          />
        </span>
      </div>
      <p className={`max-w-[34ch] text-[15px] md:text-[17px] ${sub}`}>Diga quanto quer receber. Vendemos a sua casa em 60 dias, sem comissão a somar.</p>
    </div>
  );
}

export function HeroLens({ ready = true }) {
  const ref = useRef(null);
  const size = useRef({ w: 1440, h: 900, bw: 420, bh: 300 });
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const intro = useMotionValue(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const grow = useTransform(p, [0, 0.55], [0, 1]);

  useEffect(() => {
    const el = ref.current;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const mob = w < 768;
      size.current = { w, h, bw: mob ? w * 0.62 : Math.min(460, w * 0.3), bh: mob ? h * 0.3 : Math.min(340, h * 0.38) };
    };
    measure();
    window.addEventListener("resize", measure);
    let user = false;
    let idle = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      user = true;
      clearTimeout(idle);
      idle = setTimeout(() => (user = false), 2500);
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    };
    window.addEventListener("pointermove", move, { passive: true });
    // sem rato (telemóvel) ou parado: a janela passeia devagar
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const t = (now - t0) / 1000;
      if (!user) {
        mx.set(0.5 + Math.sin(t * 0.35) * 0.22);
        my.set(0.5 + Math.sin(t * 0.5) * 0.08);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      clearTimeout(idle);
    };
  }, [mx, my]);

  useEffect(() => {
    if (!ready) return;
    const start = performance.now();
    let raf = 0;
    const f = (now) => {
      const k = Math.min(1, (now - start - 500) / 1400);
      intro.set(k <= 0 ? 0 : 1 - Math.pow(1 - k, 4));
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [ready, intro]);

  const clip = useTransform([sx, sy, grow, intro], ([x, y, g, i]) => {
    const { w, h, bw, bh } = size.current;
    const cw = bw * i + (w - bw * i) * g;
    const ch = bh * i + (h - bh * i) * g;
    const cx = x * w * (1 - g) + (w / 2) * g;
    const cy = y * h * (1 - g) + (h / 2) * g;
    const l = Math.max(0, cx - cw / 2);
    const t = Math.max(0, cy - ch / 2);
    const r = Math.max(0, w - (cx + cw / 2));
    const b = Math.max(0, h - (cy + ch / 2));
    return `inset(${t}px ${r}px ${b}px ${l}px)`;
  });
  const imgX = useTransform(sx, [0, 1], ["3%", "-3%"]);
  const imgY = useTransform(sy, [0, 1], ["3%", "-3%"]);
  const ctaOpacity = useTransform(p, [0, 0.15], [1, 0]);

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta data-hide-nav className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-white" style={{ fontFamily: SANS }}>
      <Content dark={false} ready={ready} />

      {/* dentro da janela: fotografia e o mesmo texto a branco */}
      <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ clipPath: clip }} aria-hidden="true">
        <motion.div className="absolute -inset-[4%]" style={{ x: imgX, y: imgY }}>
          <img src={PHOTO} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        <Content dark ready={ready} />
      </motion.div>

      <motion.div
        className="absolute bottom-[calc(6.5rem+env(safe-area-inset-bottom))] right-5 z-20 md:bottom-[8vh] md:right-[5vw]"
        style={{ opacity: ctaOpacity }}
      >
        <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 1, ease: EASE, delay: 1.2 }}>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark">
            Pedir estudo de mercado
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
