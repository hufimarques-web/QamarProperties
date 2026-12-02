"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "azulejos": uma só fotografia, partida numa grelha de quadrados que viram
// em 3D, em onda a partir do canto, como azulejos a assentar. Ao passar o rato,
// os quadrados por baixo dão uma volta. Título a branco por cima, em baixo.

const EASE = [0.16, 1, 0.3, 1];
const PHOTO = "/real/aveiro-canal-tarde.jpg";
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

function Tile({ c, r, cols, rows, ready }) {
  const [spin, setSpin] = useState(0);
  const busy = useRef(false);
  const d = (c + r) / (cols + rows);
  const hit = () => {
    if (busy.current) return;
    busy.current = true;
    setSpin((s) => s + 180);
    setTimeout(() => (busy.current = false), 900);
  };
  const bg = {
    backgroundImage: `url(${PHOTO})`,
    backgroundSize: `${cols * 100}% ${rows * 100}%`,
    backgroundPosition: `${(c / (cols - 1)) * 100}% ${(r / (rows - 1)) * 100}%`,
  };
  return (
    <div className="relative" style={{ perspective: "900px" }} onPointerEnter={hit}>
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateX: -180 }}
        animate={{ rotateX: ready ? spin : -180 }}
        transition={{ duration: spin ? 0.9 : 1.2, ease: EASE, delay: spin ? 0 : 0.2 + d * 1.1 }}
      >
        {/* frente: a fotografia */}
        <div className="absolute inset-0 [backface-visibility:hidden]" style={bg} />
        {/* verso: a mesma parte, virada, para a volta não mostrar buraco */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateX(180deg)]" style={{ ...bg, filter: "brightness(0.7)" }} />
      </motion.div>
    </div>
  );
}

export function HeroTiles({ ready = true }) {
  const ref = useRef(null);
  const [grid, setGrid] = useState({ cols: 12, rows: 7 });
  useEffect(() => {
    const f = () => setGrid(window.innerWidth < 768 ? { cols: 6, rows: 10 } : { cols: 12, rows: 7 });
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const { cols, rows } = grid;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gridScale = useTransform(p, [0, 1], [1, 0.86]);
  const textY = useTransform(p, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-white text-white" style={{ fontFamily: SANS }}>
      <motion.div
        className="absolute inset-0 grid gap-px bg-white"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, scale: gridScale }}
      >
        {Array.from({ length: cols * rows }, (_, i) => (
          <Tile key={`${cols}-${i}`} c={i % cols} r={Math.floor(i / cols)} cols={cols} rows={rows} ready={ready} />
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />

      <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[8vh]" style={{ y: textY }}>
        <motion.p
          className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          Imobiliária · Aveiro
        </motion.p>
        <h1 className="mt-4 font-medium leading-[0.92] tracking-[-0.05em]" style={{ fontSize: "clamp(46px, 8vw, 150px)" }}>
          {["Diga quanto", "quer receber."].map((l, k) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 1.3 + k * 0.12 }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="pointer-events-auto mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 1, ease: EASE, delay: 1.7 }}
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
