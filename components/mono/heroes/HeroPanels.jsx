"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SANS } from "./sans";

// Topo "painéis": o ecrã dividido em cinco fotografias altas, uma por passo da venda.
// A ativa abre e mostra o número, o título e o texto; muda sozinha a cada 5 s
// e ao passar o rato. Título geral por cima, em baixo à esquerda. Scroll normal.
// No telemóvel os painéis ficam em coluna e o ativo cresce na vertical.

const EASE = [0.16, 1, 0.3, 1];
const PANELS = [
  { img: "/real/aveiro-canal-fachadas.jpg", t: "Estudo de mercado", d: "Vendas reais na sua zona, não preços de anúncios." },
  { img: "/real/sala-janelas.jpg", t: "Diga o valor", d: "Recebe o que nos disser, sem comissão a descontar." },
  { img: "/casas/sala.jpg", t: "Fotografia e renders", d: "Mostramos a casa como pode ficar, por nossa conta." },
  { img: "/real/costa-nova.jpg", t: "Compradores primeiro", d: "Base de compradores com crédito já simulado." },
  { img: "/real/aveiro-canal-tarde.jpg", t: "Escritura em 60 dias", d: "Se não vendermos, fica com todo o material." },
];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroPanels({ ready = true }) {
  const [on, setOn] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!ready || hover) return;
    const t = setTimeout(() => setOn((n) => (n + 1) % PANELS.length), 5000);
    return () => clearTimeout(t);
  }, [on, ready, hover]);

  return (
    <section id="hero-desktop" data-hide-cta className="mono-root relative h-[100svh] min-h-[640px] overflow-hidden bg-[#0A0A0A] text-white" style={{ fontFamily: SANS }}>
      <div
        className="absolute inset-0 flex flex-col gap-1 md:flex-row"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {PANELS.map((pn, k) => {
          const a = on === k;
          return (
            <motion.button
              key={pn.t}
              type="button"
              onMouseEnter={() => setOn(k)}
              onClick={() => setOn(k)}
              aria-label={pn.t}
              className="relative min-h-0 min-w-0 overflow-hidden text-left"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: ready ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", flexGrow: a ? 5 : 1 }}
              transition={{ clipPath: { duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.1 + k * 0.08 }, flexGrow: { duration: 0.9, ease: EASE } }}
              style={{ flexBasis: 0 }}
            >
              <motion.img
                src={pn.img}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                animate={{ scale: a ? 1.02 : 1.15, filter: a ? "grayscale(0) brightness(0.9)" : "grayscale(0.6) brightness(0.55)" }}
                transition={{ duration: 1.2, ease: EASE }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              {/* número sempre visível */}
              <span className="absolute left-4 top-[calc(5rem+env(safe-area-inset-top))] text-[12px] font-medium tabular-nums md:left-5 md:top-[12vh]">
                {String(k + 1).padStart(2, "0")}
              </span>
              {/* texto só no ativo */}
              <motion.div
                className="absolute bottom-[38%] left-5 right-5 hidden md:block"
                animate={{ opacity: a ? 1 : 0, y: a ? 0 : 20 }}
                transition={{ duration: 0.6, ease: EASE, delay: a ? 0.35 : 0 }}
              >
                <p className="text-[clamp(22px,2vw,34px)] font-medium leading-tight tracking-[-0.02em]">{pn.t}</p>
                <p className="mt-2 max-w-[32ch] text-[15px] text-white/80">{pn.d}</p>
              </motion.div>
              {/* barra de tempo do ativo */}
              {a && ready && !hover && (
                <motion.span
                  key={`bar-${on}`}
                  className="absolute bottom-0 left-0 hidden h-[2px] bg-white md:block"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* título geral e ação */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[7vh]">
        <motion.p
          className="mb-3 text-[13px] text-white/85 md:hidden"
          key={`m-${on}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {String(on + 1).padStart(2, "0")} · {PANELS[on].t}
        </motion.p>
        <h1 className="font-medium leading-[0.95] tracking-[-0.05em] [text-shadow:0_4px_30px_rgba(0,0,0,0.3)]" style={{ fontSize: "clamp(40px, 6vw, 108px)" }}>
          {["Diga quanto quer receber."].map((l) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: ready ? "0%" : "110%" }} transition={{ duration: 1.2, ease: EASE, delay: 0.8 }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="pointer-events-auto mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
        >
          <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light">
            Pedir estudo de mercado
          </button>
          <p className="text-[15px] text-white/85">Vendemos em 60 dias. Sem comissão a somar.</p>
        </motion.div>
      </div>
    </section>
  );
}
