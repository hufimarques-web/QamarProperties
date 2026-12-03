"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SANS } from "./sans";

// Topo "filme": vídeo em ecrã inteiro, parado no primeiro plano, com o título.
// Basta um gesto de scroll (roda, trackpad, dedo ou tecla) e o vídeo corre até ao
// fim, com os capítulos a mudar em baixo; a página fica presa enquanto passa.
// Outro scroll durante o vídeo salta para o fim. No fim o vídeo encolhe para um
// retângulo e sai por cima, fica o fundo creme e entra o texto em serifa com uma
// fotografia pequena à direita (como na referência). Depois o scroll volta ao normal.

const EASE = [0.16, 1, 0.3, 1];
const SERIF = "var(--font-serif, 'Cormorant Garamond'), Georgia, serif";
const VIDEO = "/video/hero.mp4";
const POSTER = "/video/hero-poster.jpg";
const RATE = 1.8; // velocidade a que o vídeo passa
const END_AT = 12.5; // acaba já dentro de casa, num plano parado da sala
const CHAPTERS = ["O exterior", "O jardim", "A sua casa"];
const CREAM = "#F5F3EE";
const CUT = [0.76, 0, 0.24, 1];
// texto do fecho: linhas alternadas, as recuadas com recuo; *itálico*
const CLOSE_LINES = [
  ["Vender bem uma casa", false],
  ["não é baixar o preço.", true],
  ["É saber o *valor*,", false],
  ["mostrá-la como merece", true],
  ["e escolher *quem a compra.*", false],
];
const ital = (t) =>
  t.split(/(\*[^*]+\*)/).map((part, k) =>
    part.startsWith("*") ? (
      <em key={k} className="italic">
        {part.slice(1, -1)}
      </em>
    ) : (
      <React.Fragment key={k}>{part}</React.Fragment>
    )
  );

export function HeroFilm({ ready = true }) {
  const vref = useRef(null);
  const sref = useRef(null);
  const phaseRef = useRef("idle");
  const startedAt = useRef(0);
  const [phase, setPhase] = useState("idle"); // idle | playing | closing | done
  const [prog, setProg] = useState(0);

  const set = (p) => {
    phaseRef.current = p;
    setPhase(p);
  };

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let closeTimer = 0;
    const finish = () => {
      if (phaseRef.current === "done" || phaseRef.current === "closing") return;
      v.pause();
      if (v.duration) v.currentTime = Math.min(END_AT, v.duration - 0.05);
      setProg(1);
      if (reduced) {
        set("done");
        document.documentElement.style.overflow = "";
        return;
      }
      // o vídeo encolhe e sai por cima; o scroll só volta quando o texto já entrou
      set("closing");
      closeTimer = setTimeout(() => {
        set("done");
        document.documentElement.style.overflow = "";
      }, 1500);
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
      // timeupdate só chega ~4 vezes por segundo: mede mais vezes para abrandar suave
      const watch = () => {
        if (phaseRef.current !== "playing") return;
        onTime();
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    };
    // o topo conta como "no início" enquanto quase todo visível
    const atTop = () => {
      const r = sref.current?.getBoundingClientRect();
      return !!r && r.top > -120 && r.top < 40;
    };

    const onWheel = (e) => {
      const p = phaseRef.current;
      if (p === "closing") {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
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
      if (p === "closing") {
        e.preventDefault();
        return;
      }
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
      if (phaseRef.current !== "playing") return;
      // no último segundo e meio abranda, para parar suave em vez de cortar a meio
      const left = end - v.currentTime;
      if (left < 1.5) v.playbackRate = Math.max(0.35, RATE * (left / 1.5));
      if (left <= 0.02) finish();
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
      clearTimeout(closeTimer);
    };
  }, []);

  const chapter = Math.min(CHAPTERS.length - 1, Math.floor(prog * CHAPTERS.length));
  const closed = phase === "closing" || phase === "done";

  return (
    <section
      ref={sref}
      id="hero-desktop"
      data-hide-cta
      data-hide-nav={phase === "done" ? "dark" : "light"}
      className="mono-root relative h-[100svh] min-h-[600px] md:h-screen overflow-hidden text-white"
      style={{ fontFamily: SANS, backgroundColor: closed ? CREAM : "#0A0A0A", transition: "background-color 0.6s" }}
    >
      {/* vídeo: no fecho encolhe para um retângulo e depois para uma faixa no topo */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{
          clipPath: closed
            ? ["inset(0% 0% 0% 0%)", "inset(9% 9% 26% 9%)", "inset(9% 9% 90% 9%)"]
            : "inset(0% 0% 0% 0%)",
          opacity: phase === "done" ? 0 : 1,
        }}
        transition={{ clipPath: { duration: 1.1, ease: CUT, times: [0, 0.45, 1] }, opacity: { duration: 0.3 } }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: ready ? 1 : 1.12 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          <video ref={vref} src={VIDEO} poster={POSTER} muted playsInline preload="auto" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/70" />
        </motion.div>
      </motion.div>

      <h1 className="sr-only">A sua casa, vendida em 60 dias. A Qamar vende a sua casa em Aveiro pelo valor líquido que nos disser, sem comissão a somar.</h1>

      {/* abertura: capítulo, título em serifa (segunda linha em itálico e recuada) e texto */}
      <AnimatePresence>
        {phase === "idle" && (
          <motion.div
            key="intro"
            className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[calc(15rem+env(safe-area-inset-bottom))] md:px-[5vw] md:pb-[17vh]"
            exit={{ opacity: 0, y: -24, filter: "blur(6px)", transition: { duration: 0.8, ease: EASE } }}
          >
            <motion.p
              className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-white/75 md:text-[11px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ delay: 0.25, duration: 1 }}
            >
              <span className="h-px w-8 bg-white/60" />
              Capítulo 01 — A casa
            </motion.p>
            <div aria-hidden="true" className="leading-[0.95]" style={{ fontFamily: SERIF, fontSize: "clamp(50px, 7.4vw, 140px)", fontWeight: 400 }}>
              {[
                ["A sua casa,", ""],
                ["vendida em 60 dias.", "italic pl-[0.55em]"],
              ].map(([l, cls], k) => (
                <span key={l} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block ${cls}`}
                    initial={{ y: "110%" }}
                    animate={{ y: ready ? "0%" : "110%" }}
                    transition={{ duration: 1.4, ease: EASE, delay: 0.15 + k * 0.12 }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.p
              className="mt-6 max-w-[46ch] text-[14px] leading-relaxed text-white/80 md:text-[15px]"
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.55, duration: 1, ease: EASE }}
            >
              A Qamar vende a sua casa pelo valor líquido que nos disser. Estudo de mercado, fotografia e compradores
              prontos, sem comissão a somar.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* fecho: fundo creme, texto em serifa com linhas alternadas e fotografia à direita */}
      {closed && (
        <div className="absolute inset-0 z-10 flex items-center px-5 text-[#1A1714] md:px-[6vw]">
          <div className="w-full md:w-[64%]">
            <motion.p
              className="mb-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-[#6B645C] md:text-[11px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <span className="h-px w-8 bg-[#6B645C]/60" />
              02 — A forma Qamar
            </motion.p>
            <div className="leading-[1.08]" style={{ fontFamily: SERIF, fontSize: "clamp(34px, 4.3vw, 78px)" }}>
              {CLOSE_LINES.map(([t, indent], k) => (
                <motion.span
                  key={t}
                  className={`block ${indent ? "pl-[1.1em]" : ""}`}
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.55 + k * 0.09 }}
                >
                  {ital(t)}
                </motion.span>
              ))}
            </div>
            <motion.p
              className="mt-10 max-w-[48ch] text-[14px] leading-relaxed text-[#6B645C] md:text-[15px]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9, ease: EASE }}
            >
              A Qamar estuda o mercado, fotografa e mostra a casa por nossa conta, e só ganha acima do valor que nos disser.
            </motion.p>
          </div>
          <motion.div
            className="absolute right-[6vw] top-1/2 hidden aspect-[3/4] w-[min(20vw,300px)] -translate-y-1/2 overflow-hidden md:block"
            initial={{ opacity: 0, y: 60, clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.2, ease: CUT, delay: 0.8 }}
          >
            <img src="/casas/sala.jpg" alt="Sala com luz natural" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      )}

      {/* "scroll" ao centro, com a linha a correr */}
      <motion.div
        className="absolute inset-x-0 bottom-[calc(8.5rem+env(safe-area-inset-bottom))] z-10 flex flex-col items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-white/80 md:bottom-[9vh]"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready && !closed ? 1 : 0 }}
        transition={{ delay: closed ? 0 : 0.9, duration: closed ? 0.3 : 1 }}
      >
        <span>{phase === "playing" ? "A ver a casa" : "Scroll"}</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/25">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-white" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.div>

      {/* em baixo à esquerda: número e nome do capítulo; a linha enche com o vídeo */}
      <motion.div
        className="absolute bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-5 z-10 md:bottom-8 md:left-[5vw]"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready && !closed ? 1 : 0 }}
        transition={{ delay: closed ? 0 : 0.9, duration: closed ? 0.3 : 1 }}
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={chapter}
            className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.32em] text-white/80 md:text-[11px]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="tabular-nums">{String(chapter + 1).padStart(2, "0")}</span>
            <span className="relative h-px w-10 bg-white/30">
              <span className="absolute inset-y-0 left-0 bg-white" style={{ width: `${((prog * CHAPTERS.length) % 1 || (prog >= 1 ? 1 : 0)) * 100}%` }} />
            </span>
            {CHAPTERS[chapter]}
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
