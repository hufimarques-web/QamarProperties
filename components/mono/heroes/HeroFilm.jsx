"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SANS } from "./sans";

// Topo "filme": vídeo em ecrã inteiro, parado no primeiro plano, com o título.
// Basta um gesto de scroll (roda, trackpad, dedo ou tecla) e o vídeo corre até ao
// fim, com os capítulos a mudar em baixo; a página fica presa enquanto passa.
// Outro scroll durante o vídeo salta para o fim. No fim aparece a ação e o scroll
// volta ao normal.

const EASE = [0.16, 1, 0.3, 1];
const SERIF = "'Cormorant Garamond', Georgia, serif";
const VIDEO = "/video/hero.mp4";
const POSTER = "/video/hero-poster.jpg";
const RATE = 1.8; // velocidade a que o vídeo passa
const END_AT = 13.5; // segundos do vídeo que passam (a parte de fora da casa)
const CHAPTERS = ["O exterior", "O jardim", "A sua casa"];
const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

export function HeroFilm({ ready = true }) {
  const vref = useRef(null);
  const sref = useRef(null);
  const phaseRef = useRef("idle");
  const startedAt = useRef(0);
  const [phase, setPhase] = useState("idle"); // idle | playing | done
  const [prog, setProg] = useState(0);

  const set = (p) => {
    phaseRef.current = p;
    setPhase(p);
  };

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      if (phaseRef.current === "done") return;
      v.pause();
      if (v.duration) v.currentTime = Math.min(END_AT, v.duration - 0.05);
      setProg(1);
      set("done");
      document.documentElement.style.overflow = "";
    };
    const start = () => {
      if (phaseRef.current !== "idle") return;
      if (reduced) return finish();
      set("playing");
      startedAt.current = performance.now();
      const r = sref.current.getBoundingClientRect();
      if (Math.abs(r.top) > 1) window.scrollTo({ top: window.scrollY + r.top, behavior: "instant" });
      document.documentElement.style.overflow = "hidden";
      v.playbackRate = RATE;
      v.play().catch(finish);
    };
    // o topo conta como "no início" enquanto quase todo visível
    const atTop = () => {
      const r = sref.current?.getBoundingClientRect();
      return !!r && r.top > -120 && r.top < 40;
    };

    const onWheel = (e) => {
      const p = phaseRef.current;
      if (p === "playing") {
        e.preventDefault();
        e.stopImmediatePropagation();
        // um segundo gesto (não a inércia do primeiro) salta para o fim
        if (e.deltaY > 0 && performance.now() - startedAt.current > 1200) finish();
        return;
      }
      if (p === "idle" && atTop() && e.deltaY > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        start();
      }
    };
    let ty = 0;
    const onTouchStart = (e) => (ty = e.touches[0].clientY);
    const onTouchMove = (e) => {
      const p = phaseRef.current;
      const dy = ty - e.touches[0].clientY;
      if (p === "playing") {
        e.preventDefault();
        if (dy > 40 && performance.now() - startedAt.current > 1200) finish();
        return;
      }
      if (p === "idle" && atTop() && dy > 12) {
        e.preventDefault();
        start();
      }
    };
    const onKey = (e) => {
      if (!["ArrowDown", "PageDown", " ", "Spacebar"].includes(e.key)) return;
      const p = phaseRef.current;
      if (p === "playing") {
        e.preventDefault();
        finish();
      } else if (p === "idle" && atTop()) {
        e.preventDefault();
        start();
      }
    };
    const onTime = () => {
      if (!v.duration) return;
      const end = Math.min(END_AT, v.duration);
      setProg(Math.min(1, v.currentTime / end));
      if (phaseRef.current === "playing" && v.currentTime >= end) finish();
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey, { capture: true });
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", finish);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey, { capture: true });
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", finish);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const chapter = Math.min(CHAPTERS.length - 1, Math.floor(prog * CHAPTERS.length));

  return (
    <section
      ref={sref}
      id="hero-desktop"
      data-hide-cta
      data-hide-nav="light"
      className="mono-root relative h-[100svh] min-h-[600px] md:h-screen overflow-hidden bg-[#0A0A0A] text-white"
      style={{ fontFamily: SANS }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={ready ? { scale: 1, opacity: 1 } : { scale: 1.08, opacity: 0 }}
        transition={{ duration: 2, ease: EASE }}
      >
        <video ref={vref} src={VIDEO} poster={POSTER} muted playsInline preload="auto" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/5 to-black/65" />
      </motion.div>

      <h1 className="sr-only">Diga quanto quer receber. Vendemos a sua casa em Aveiro em 60 dias, sem comissão a somar.</h1>

      {/* texto de abertura: sai quando o vídeo começa */}
      <AnimatePresence>
        {phase === "idle" && (
          <motion.div
            key="intro"
            className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(10rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[14vh]"
            exit={{ opacity: 0, y: -30, transition: { duration: 0.7, ease: EASE } }}
          >
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/75">Qamar · Imobiliária em Aveiro</p>
            <div aria-hidden="true" className="leading-[0.92] tracking-[-0.01em]" style={{ fontFamily: SERIF, fontSize: "clamp(52px, 8vw, 150px)" }}>
              {[
                ["Diga quanto", ""],
                ["quer receber.", "italic"],
              ].map(([l, it], k) => (
                <span key={l} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block ${it} ${k ? "pl-[0.6em]" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: ready ? "0%" : "110%" }}
                    transition={{ duration: 1.4, ease: EASE, delay: 0.6 + k * 0.14 }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.p
              className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-white/80 md:text-[16px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              Vendemos a sua casa em 60 dias, pelo valor líquido que nos disser. Sem comissão a somar.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* capítulos enquanto o vídeo passa */}
      <AnimatePresence mode="wait">
        {phase === "playing" && (
          <motion.p
            key={`c-${chapter}`}
            className="absolute bottom-[calc(10rem+env(safe-area-inset-bottom))] left-5 z-10 md:bottom-[14vh] md:left-[5vw]"
            style={{ fontFamily: SERIF, fontSize: "clamp(40px, 5vw, 88px)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="mr-4 align-middle font-sans text-[12px] font-medium tracking-[0.2em] text-white/70" style={{ fontFamily: SANS }}>
              {String(chapter + 1).padStart(2, "0")}
            </span>
            <span className="italic">{CHAPTERS[chapter]}</span>
          </motion.p>
        )}
      </AnimatePresence>

      {/* fim: ação */}
      <AnimatePresence>
        {phase === "done" && (
          <motion.div
            key="end"
            className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(10rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[12vh]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <p className="leading-[0.95]" style={{ fontFamily: SERIF, fontSize: "clamp(48px, 7vw, 128px)" }}>
              Vendemos em <span className="italic">60 dias.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <button type="button" onClick={() => openSeller()} className="btn-lux btn-lux--solid-light">
                Pedir estudo de mercado
              </button>
              <button type="button" onClick={() => openSeller({ view: "sim" })} className="py-2 text-[14px] text-white/85 underline underline-offset-4">
                Quanto lhe sobra numa venda tradicional?
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* linha de baixo: capítulo, tempo do vídeo e "scroll" */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-8">
        <div className="relative h-px bg-white/25">
          <div className="absolute inset-y-0 left-0 bg-white" style={{ width: `${prog * 100}%`, transition: "width 0.25s linear" }} />
        </div>
        <div className="mt-3 flex items-center justify-between pr-14 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
          <span>
            {String(chapter + 1).padStart(2, "0")} — {CHAPTERS[chapter]}
          </span>
          <span className="flex items-center gap-3">
            {phase === "idle" ? "Faça scroll" : phase === "playing" ? "A ver a casa" : "Continue a descer"}
            <span className="relative h-5 w-px overflow-hidden bg-white/30">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-white" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
