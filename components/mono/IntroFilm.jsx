"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Entrada: ecrã preto, o QAMAR do logótipo aparece ao centro, uma linha fina
// cresce por baixo e "Imobiliária · Aveiro" entra; em baixo, "A carregar" passa
// a "Pronto". Depois a linha abre até às pontas e o preto desvanece para o vídeo.

const EASE = [0.16, 1, 0.3, 1];
const SANS = "Inter, system-ui, sans-serif";

export function IntroFilm({ onReveal, onDone }) {
  const [step, setStep] = useState(0); // 0 a entrar · 1 pronto · 2 a abrir
  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1900);
    const t2 = setTimeout(() => setStep(2), 2500);
    const t3 = setTimeout(() => onReveal && onReveal(), 2750);
    const t4 = setTimeout(() => onDone && onDone(), 3500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onReveal, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#0A0A0A] text-white"
      style={{ fontFamily: SANS }}
      initial={{ opacity: 1 }}
      animate={{ opacity: step === 2 ? 0 : 1 }}
      transition={{ duration: 0.9, ease: "easeInOut", delay: step === 2 ? 0.35 : 0 }}
      aria-hidden="true"
    >
      <motion.img
        src="/logo/qamar-word-light.png"
        alt=""
        className="w-[min(62vw,340px)]"
        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
      />
      {/* linha: cresce até à largura da palavra e, no fim, até às pontas */}
      <motion.span
        className="mt-6 block h-px bg-white/70"
        initial={{ width: "0vw" }}
        animate={{ width: step === 2 ? "100vw" : "min(70vw, 400px)" }}
        transition={{ duration: step === 2 ? 0.8 : 1.3, ease: step === 2 ? [0.76, 0, 0.24, 1] : EASE, delay: step === 2 ? 0 : 0.6 }}
      />
      <motion.p
        className="mt-4 text-[10px] font-medium uppercase tracking-[0.42em] text-white/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: step === 2 ? 0 : 1 }}
        transition={{ duration: 0.8, delay: step === 2 ? 0 : 1.1 }}
      >
        Imobiliária · Aveiro
      </motion.p>
      <motion.p
        className="absolute bottom-[8vh] text-[10px] font-medium uppercase tracking-[0.42em] text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: step === 2 ? 0 : 1 }}
        transition={{ duration: 0.6, delay: step === 0 ? 0.8 : 0 }}
      >
        {step === 0 ? "A carregar" : "Pronto"}
      </motion.p>
    </motion.div>
  );
}
