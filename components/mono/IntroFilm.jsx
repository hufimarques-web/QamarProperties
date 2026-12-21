"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Entrada (como na referência):
// 1. ecrã preto, uma linha fina cresce ao centro e o QAMAR do logótipo, grande, aparece por cima;
//    "Gestão patrimonial · Aveiro" por baixo e, em baixo, "A carregar" → "Pronto";
// 2. a linha abre até às pontas e o vídeo abre a partir dela, como uma faixa que cresce
//    (o preto parte-se em duas metades que fogem para cima e para baixo);
// 3. ao mesmo tempo o QAMAR grande sobe e encolhe até ao lugar do logótipo da barra de cima.

const EASE = [0.16, 1, 0.3, 1];
const CUT = [0.76, 0, 0.24, 1];
const SANS = "var(--font-sans, Inter), system-ui, sans-serif";
const WORD_RATIO = 522 / 144; // largura/altura do "QAMAR" recortado do logótipo

export function IntroFilm({ onReveal, onDone }) {
  const [step, setStep] = useState(0); // 0 a entrar · 1 pronto · 2 linha às pontas · 3 abrir
  // telemóvel: a mesma entrada, em cerca de 1,2 s (o computador fica com a versão completa)
  const [k] = useState(() => (window.matchMedia("(max-width: 767px)").matches ? 0.36 : 1));
  const logoRef = useRef(null);
  const [fly, setFly] = useState(null); // destino do logótipo (x, y, escala)

  useEffect(() => {
    const ts = [
      setTimeout(() => setStep(1), 1700 * k),
      setTimeout(() => setStep(2), 2100 * k),
      setTimeout(() => setStep(3), 2450 * k),
      setTimeout(() => onReveal && onReveal(), 2400 * k),
      setTimeout(() => onDone && onDone(), 3500 * k),
    ];
    return () => ts.forEach(clearTimeout);
  }, [onReveal, onDone, k]);

  // quando abre, mede onde está o logótipo da barra e calcula o voo até lá
  useLayoutEffect(() => {
    if (step !== 3 || !logoRef.current) return;
    const me = logoRef.current.getBoundingClientRect();
    const nav = document.querySelector("[data-nav-logo]");
    if (!nav) return setFly({ x: 0, y: -window.innerHeight * 0.4, s: 0.2, o: 0 });
    const r = nav.getBoundingClientRect();
    const w = r.height * WORD_RATIO; // a palavra ocupa a altura toda do logótipo da barra
    setFly({
      x: r.left + w / 2 - (me.left + me.width / 2),
      y: r.top + r.height / 2 - (me.top + me.height / 2),
      s: w / me.width,
      o: 1,
    });
  }, [step]);

  const open = step === 3;
  return (
    <div className="fixed inset-0 z-[2000]" style={{ fontFamily: SANS }} aria-hidden="true">
      {/* as duas metades pretas: partem-se a partir da linha */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[54%] bg-[#221A16]"
        animate={{ y: open ? "-101%" : "0%" }}
        transition={{ duration: 0.9 * k, ease: CUT }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[46%] bg-[#221A16]"
        animate={{ y: open ? "101%" : "0%" }}
        transition={{ duration: 0.9 * k, ease: CUT }}
      />

      {/* linha ao centro (na junção das metades) */}
      <motion.span
        className="absolute left-1/2 top-[54%] block h-px -translate-x-1/2 bg-white/75"
        initial={{ width: "0vw" }}
        animate={{ width: step >= 2 ? "100vw" : "min(70vw, 420px)", opacity: open ? 0 : 1 }}
        transition={{
          width: { duration: (step >= 2 ? 0.45 : 1.3) * k, ease: step >= 2 ? CUT : EASE, delay: step >= 2 ? 0 : 0.1 * k },
          opacity: { duration: 0.3 * k },
        }}
      />

      {/* QAMAR grande; no fim voa para o logótipo da barra */}
      <div className="absolute inset-x-0 top-[54%] flex -translate-y-full justify-center pb-6">
        <motion.img
          ref={logoRef}
          src="/logo/qamar-word-light.png"
          alt=""
          className="w-[min(70vw,520px)] origin-center"
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          animate={
            fly
              ? { opacity: [1, 1, 0], x: fly.x, y: fly.y, scale: fly.s, filter: "blur(0px)" }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={
            fly
              ? { duration: 0.95 * k, ease: CUT, opacity: { duration: 1.05 * k, times: [0, 0.85, 1] } }
              : { duration: 1.3 * k, ease: EASE, delay: 0.5 * k }
          }
        />
      </div>

      <motion.p
        className="absolute inset-x-0 top-[54%] mt-5 text-center text-[10px] font-medium uppercase tracking-[0.42em] text-white/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 2 ? 0 : 1 }}
        transition={{ duration: 0.6 * k, delay: step >= 2 ? 0 : k }}
      >
        Gestão patrimonial · Aveiro
      </motion.p>
      <motion.p
        className="absolute inset-x-0 bottom-[8vh] text-center text-[10px] font-medium uppercase tracking-[0.42em] text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 2 ? 0 : 1 }}
        transition={{ duration: 0.5 * k, delay: step === 0 ? 0.8 * k : 0 }}
      >
        {step === 0 ? "A carregar" : "Pronto"}
      </motion.p>
    </div>
  );
}
