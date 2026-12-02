"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo "persianas": uma só fotografia, cortada em lâminas verticais que rodam em 3D
// e abrem a partir do centro, como persianas. Ao descer, voltam a fechar umas atrás
// das outras e entra o branco da página. Título a preto na faixa branca de baixo.

const EASE = [0.16, 1, 0.3, 1];
const PHOTO = "/real/aveiro-canal-fachadas.jpg";
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

function Slat({ k, n, p, ready }) {
  const mid = (n - 1) / 2;
  const order = Math.abs(k - mid) / mid; // 0 no centro, 1 nas pontas
  const start = 0.05 + (k / (n - 1)) * 0.35;
  const rot = useTransform(p, [start, start + 0.4], [0, -88]);
  return (
    <motion.div
      className="relative h-full"
      style={{ flex: 1, transformStyle: "preserve-3d" }}
      initial={{ rotateY: 90 }}
      animate={ready ? { rotateY: 0 } : { rotateY: 90 }}
      transition={{ duration: 1.5, ease: EASE, delay: 0.15 + order * 0.6 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          rotateY: rot,
          backgroundImage: `url(${PHOTO})`,
          backgroundSize: `${n * 100}% 100%`,
          backgroundPosition: `${(k / (n - 1)) * 100}% 50%`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/15" />
      </motion.div>
    </motion.div>
  );
}

export function HeroBlinds({ ready = true }) {
  const ref = useRef(null);
  const [n, setN] = useState(14);
  useEffect(() => {
    const f = () => setN(window.innerWidth < 768 ? 7 : 14);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(p, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-white" style={{ fontFamily: SANS }}>
      {/* persianas */}
      <div className="absolute inset-x-0 top-0 flex h-[66%] md:h-[72%]" style={{ perspective: "1400px" }}>
        {Array.from({ length: n }, (_, k) => (
          <Slat key={`${n}-${k}`} k={k} n={n} p={p} ready={ready} />
        ))}
      </div>

      {/* faixa branca com o título */}
      <motion.div className="absolute inset-x-0 bottom-0 z-10 flex h-[34%] flex-col justify-center px-5 md:h-[28%] md:flex-row md:items-center md:justify-between md:px-[5vw]" style={{ y: textY }}>
        <h1 className="font-medium leading-[0.95] tracking-[-0.05em] text-[#0A0A0A]" style={{ fontSize: "clamp(38px, 6.4vw, 118px)" }}>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 1 }}>
              Diga quanto quer receber.
            </motion.span>
          </span>
        </h1>
        <motion.div
          className="mt-5 flex flex-col gap-3 md:mt-0 md:max-w-[300px] md:items-start"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 1, ease: EASE, delay: 1.3 }}
        >
          <p className="text-[15px] text-neutral-600">Vendemos em 60 dias. Sem comissão a somar.</p>
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-dark">
            Pedir estudo de mercado
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
