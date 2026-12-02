"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SANS } from "./sans";

// Topo cinematográfico: canal de Aveiro ao fim do dia em ecrã inteiro, título no céu
// com "receber." na letra do logótipo, barra de vidro com o primeiro passo.

const SERIF = "'Cormorant Garamond', Georgia, serif";
const EASE = [0.16, 1, 0.3, 1];
const TIPOS = ["Apartamento", "Moradia", "Outro"];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

function Letters({ text, delay, ready, className = "", style }) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`} style={style} aria-hidden="true">
      {[...text].map((ch, k) => (
        <motion.span
          key={k}
          className="inline-block"
          initial={{ opacity: 0, y: "0.35em", filter: "blur(12px)" }}
          animate={ready ? { opacity: 1, y: "0em", filter: "blur(0px)" } : { opacity: 0, y: "0.35em", filter: "blur(12px)" }}
          transition={{ duration: 1.1, ease: EASE, delay: delay + k * 0.035 }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroDusk({ ready = true }) {
  const ref = useRef(null);
  const [tipo, setTipo] = useState("");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(p, [0, 1], ["0%", "22%"]);
  const textY = useTransform(p, [0, 1], ["0%", "-40%"]);
  const textOpacity = useTransform(p, [0, 0.5], [1, 0]);
  const fade = (delay, y = 20) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 1.2, ease: EASE, delay },
  });

  return (
    <section ref={ref} id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-[#1a1420] text-white" style={{ fontFamily: SANS }}>
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <motion.img
          src="/real/aveiro-canal-tarde.jpg"
          alt="Canal Central de Aveiro ao fim do dia, com o céu cor-de-rosa"
          className="h-full w-full object-cover object-[68%_60%] md:object-[50%_62%]"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={ready ? { scale: 1.04, opacity: 1 } : { scale: 1.25, opacity: 0 }}
          transition={{ scale: { duration: 3.2, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 1.2 } }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120c18]/30 via-transparent to-black/65" />
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full flex-col items-center px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-[calc(6.5rem+env(safe-area-inset-top))] text-center md:px-[5vw] md:pb-10 md:pt-[17vh]"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-white/80" {...fade(0.5, 10)}>
          <span className="h-px w-8 bg-white/50" />
          Aveiro · Portugal
          <span className="h-px w-8 bg-white/50" />
        </motion.p>
        <h1 className="mt-6 font-medium leading-[0.95] tracking-[-0.045em] [text-shadow:0_4px_40px_rgba(20,10,30,0.35)] md:mt-8" style={{ fontSize: "clamp(46px, 7.6vw, 136px)" }} aria-label="Diga quanto quer receber.">
          <span className="block">
            <Letters text="Diga quanto" delay={0.7} ready={ready} />
          </span>
          <span className="block">
            <Letters text="quer " delay={1.1} ready={ready} />
            <Letters text="receber." delay={1.28} ready={ready} className="font-light italic tracking-[-0.01em]" style={{ fontFamily: SERIF, fontSize: "1.12em" }} />
          </span>
        </h1>
        <motion.p className="mt-6 max-w-[34ch] text-[16px] leading-relaxed text-white/85 md:mt-8 md:max-w-none md:text-[19px]" {...fade(1.7)}>
          Vendemos a sua casa em 60 dias. Sem comissão a somar.
        </motion.p>
        <motion.div className="mt-auto w-full max-w-[760px] border border-white/25 bg-white/10 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:mt-12" {...fade(2, 30)}>
          <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
            <p className="hidden shrink-0 items-center px-4 text-[13px] text-white/80 md:flex">O que quer vender?</p>
            <div className="grid flex-1 grid-cols-3 gap-2" role="radiogroup" aria-label="O que quer vender?">
              {TIPOS.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={tipo === t}
                  onClick={() => setTipo(t)}
                  className={`min-h-[50px] px-2 text-[14px] transition-colors ${tipo === t ? "bg-white text-[#0A0A0A]" : "bg-white/10 text-white hover:bg-white/20"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openSeller(tipo ? { tipo } : {})}
              className="flex min-h-[50px] items-center justify-center gap-3 bg-white px-6 text-[12px] font-medium uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-white/90"
            >
              Pedir estudo de mercado <span aria-hidden="true">→</span>
            </button>
          </div>
        </motion.div>
        <motion.button type="button" onClick={() => openSeller({ view: "sim" })} className="mt-4 text-[13px] text-white/75 underline-offset-4 hover:text-white hover:underline" {...fade(2.2, 0)}>
          Quanto lhe sobra numa venda tradicional? Fazer as contas →
        </motion.button>
      </motion.div>
    </section>
  );
}
