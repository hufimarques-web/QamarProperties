"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "campo de fotografias" — técnica do Floema (Awwwards, Site do Mês, maio 2026,
// estúdio português Bürocratik), adaptada à Qamar:
// fundo claro, uma só frase ao centro, e fotografias reais de casas e de Aveiro a
// flutuar em profundidade, a vir devagar na direção de quem vê. O rato inclina o
// espaço; o scroll acelera as fotos e o texto sai. Não prende o scroll.

const EASE = [0.16, 1, 0.3, 1];
const PHOTOS = Array.from({ length: 16 }, (_, k) => `/hero-field/f${k + 1}.jpg`);

const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroField({ ready = true }) {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(p, [0, 1], ["0%", "-60%"]);
  const textOpacity = useTransform(p, [0, 0.45], [1, 0]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const mobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = mobile ? 20 : 38;
    // cada foto nasce à volta da frase e afasta-se para fora do ecrã enquanto cresce
    // (voo em velocidade). t vai de 0 (a nascer) a 1 (a sair do ecrã).
    const RX = mobile ? 34 : 27; // vw: meia largura da zona livre da frase
    const RY = mobile ? 19 : 19; // vh: meia altura
    stage.innerHTML = "";
    const list = [];
    const spawn = (it, t) => {
      it.a = Math.random() * Math.PI * 2;
      it.t = t;
      it.v = 0.075 + Math.random() * 0.05; // por segundo
    };
    for (let k = 0; k < N; k++) {
      const el = document.createElement("div");
      const land = Math.random() < 0.45;
      const w = mobile ? 15 + Math.random() * 9 : 6.5 + Math.random() * 5; // vw
      el.style.cssText = `position:absolute;left:50%;top:50%;width:${w}vw;aspect-ratio:${land ? "4/3" : "3/4"};will-change:transform,opacity;overflow:hidden;background:#e7e5e0;box-shadow:0 14px 40px rgba(0,0,0,0.10);opacity:0`;
      const img = document.createElement("img");
      img.src = PHOTOS[k % PHOTOS.length];
      img.alt = "";
      img.decoding = "async";
      img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
      el.appendChild(img);
      stage.appendChild(el);
      const it = { el, w };
      spawn(it, k / N);
      list.push(it);
    }

    // rato: o espaço desloca-se um pouco (as fotos maiores mexem mais: profundidade)
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    let lastP = p.get();
    let boost = 0;
    const start = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const v = p.get();
      boost = boost * 0.9 + Math.abs(v - lastP) * 40;
      lastP = v;
      const intro = Math.max(0, 1 - (now - start) / 1800);
      const speed = reduced ? 0 : 1 + boost + intro * 6;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      for (const it of list) {
        it.t += it.v * speed * dt;
        if (it.t > 1) spawn(it, 0);
        const t = it.t;
        const e = t * t; // acelera ao aproximar-se
        const spread = 1 + e * 2.6;
        const cx = Math.cos(it.a) * RX * spread; // vw
        const cy = Math.sin(it.a) * RY * spread; // vh
        const sc = 0.28 + e * 1.5;
        const op = Math.min(1, t / 0.18, (1 - t) / 0.12);
        const par = sc * 14; // px de paralaxe do rato
        it.el.style.opacity = String(Math.max(0, op));
        it.el.style.zIndex = String(Math.round(t * 100));
        it.el.style.transform = `translate(calc(${cx}vw - 50% + ${-mx * par}px), calc(${cy}vh - 50% + ${-my * par}px)) scale(${sc})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [p]);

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
      className="mono-root relative h-[100svh] min-h-[620px] overflow-hidden bg-[#F1F0EC]"
      style={{ fontFamily: SANS }}
    >
      {/* espaço 3D com as fotografias */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      >
        <div ref={stageRef} className="absolute inset-0" />
      </motion.div>

      {/* frase ao centro */}
      <motion.div
        className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500" {...fade(0.6, 8)}>
          Imobiliária em Aveiro
        </motion.p>
        <h1 className="font-medium leading-[1.02] tracking-[-0.04em] text-[#0A0A0A]" style={{ fontSize: "clamp(36px, 4.8vw, 84px)" }}>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}>
              Diga quanto quer receber.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block text-neutral-400" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 0.82 }}>
              Vendemos em 60 dias.
            </motion.span>
          </span>
        </h1>
        <motion.div className="pointer-events-auto mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-5" {...fade(1.2)}>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark">
            Pedir estudo de mercado
          </button>
          <button
            type="button"
            onClick={() => openSeller({ view: "sim" })}
            className="py-2 text-[14px] text-neutral-600 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:underline"
          >
            Quanto lhe sobra numa venda tradicional?
          </button>
        </motion.div>
      </motion.div>

      {/* rodapé do topo */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 hidden items-center justify-between px-[4vw] pb-7 pr-24 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500 md:flex"
        style={{ opacity: textOpacity }}
      >
        <span>Valor líquido · Sem comissão a somar</span>
        <span>Fotografias reais de casas e de Aveiro</span>
      </motion.div>
    </section>
  );
}
