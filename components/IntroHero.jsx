"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HeroFilm } from "./mono/heroes/HeroFilm";
import { HeroMobile } from "./mono/heroes/HeroMobile";
import { IntroFilm } from "./mono/IntroFilm";
import { img as rimg } from "@/lib/img";

// Imagens do loader (rodam no centro enquanto o contador sobe)
const LOADER_IMAGES = [
  "/intro/l1.jpg",
  "/intro/l2.jpg",
  "/intro/l3.jpg",
  "/intro/l4.jpg",
  "/intro/l5.jpg",
];
const HERO_IMAGE_MOBILE = "/intro/hero-mobile.jpg";

// Tempos da entrada (ms)
const T_LOGO = 1300; // contador chega a 100: a imagem sai e o logo aparece em grande
const T_FLY = 2200; // o logo sobe e encolhe até ao menu (como na Emaar)
const T_REVEAL = 2350; // o fundo creme dissolve-se e mostra o topo do site
const T_DONE = 3300; // fim (o logo do menu toma o lugar do logo da entrada)

const EASE = [0.76, 0, 0.24, 1];
const SERIF = "var(--font-serif), Georgia, serif";

// ── Entrada no computador ──
// Loader da Spinta (imagens a rodar + contador) → logo em grande no centro
// → o logo voa até ao menu enquanto o fundo se dissolve (Emaar).
function Intro({ onReveal, onDone }) {
  const [phase, setPhase] = useState("loading"); // loading → logo → fly
  const [count, setCount] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const [flight, setFlight] = useState(null);
  const logoRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("qamar-intro");
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / (T_LOGO - 150));
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const cycle = setInterval(() => setImgIndex((i) => (i + 1) % LOADER_IMAGES.length), 240);

    const t1 = setTimeout(() => {
      clearInterval(cycle);
      setPhase("logo");
    }, T_LOGO);
    const t2 = setTimeout(() => {
      const target = document.querySelector("[data-nav-logo]");
      const src = logoRef.current;
      if (target && src) {
        const a = src.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        setFlight({ x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width });
      }
      setPhase("fly");
    }, T_FLY);
    const t3 = setTimeout(onReveal, T_REVEAL);
    const t4 = setTimeout(() => document.body.classList.remove("qamar-intro"), T_DONE);
    const t5 = setTimeout(onDone, T_DONE + 400);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(cycle);
      [t1, t2, t3, t4, t5].forEach(clearTimeout);
      document.body.classList.remove("qamar-intro");
    };
  }, [onDone, onReveal]);

  const loading = phase === "loading";
  const flying = phase === "fly";

  return (
    <>
      {/* Fundo creme + imagens do loader + contador — dissolve-se no fim */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[2000] overflow-hidden"
        style={{ background: "#F5F0EA" }}
        animate={{ opacity: flying ? 0 : 1 }}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: flying ? 0.2 : 0 }}
        aria-hidden="true"
      >
        {/* imagem central a rodar */}
        <motion.div
          className="absolute left-1/2 top-1/2 overflow-hidden rounded-[4px]"
          style={{ width: "clamp(140px, 14vw, 240px)", height: "clamp(105px, 10.5vw, 180px)", x: "-50%", y: "-50%" }}
          animate={loading ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          {LOADER_IMAGES.map((src, i) => (
            <img
              key={src}
              {...rimg(src)}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: i === imgIndex ? 1 : 0 }}
            />
          ))}
        </motion.div>

        {/* linha de progresso */}
        <div className="absolute right-[5vw] top-1/2 h-[28vh] w-px -translate-y-1/2 bg-black/10">
          <div className="absolute left-0 top-0 w-px bg-black/70" style={{ height: `${count}%`, opacity: loading ? 1 : 0, transition: "opacity .3s" }} />
        </div>

        {/* contador */}
        <motion.div
          className="absolute bottom-[5vh] right-[5vw] leading-none text-[#221A16]"
          style={{ fontFamily: SERIF, fontSize: "clamp(48px, 6vw, 96px)", fontVariantNumeric: "lining-nums tabular-nums" }}
          animate={{ opacity: loading ? 1 : 0, y: loading ? 0 : 20 }}
          transition={{ duration: 0.5 }}
        >
          {String(count).padStart(3, "0")}
        </motion.div>
        <motion.p
          className="absolute bottom-[5vh] left-[5vw] font-body text-xs uppercase tracking-[0.3em] text-black/50"
          animate={{ opacity: loading ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          Venda com valor líquido
        </motion.p>
      </motion.div>

      {/* Logo grande, linha e frase — camada própria para o logo voar até ao menu */}
      <div className="pointer-events-none fixed inset-0 z-[2001] flex items-center justify-center" aria-hidden="true">
        <div className="flex flex-col items-center text-center">
          <motion.div
            ref={logoRef}
            className="relative w-[44vw] max-w-[720px] will-change-transform"
            style={{ transformOrigin: "0 0" }}
            initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
            animate={
              flying && flight
                ? { opacity: 1, x: flight.x, y: flight.y, scale: flight.scale, filter: "blur(0px)" }
                : loading
                  ? { opacity: 0, y: 14, filter: "blur(10px)" }
                  : { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }
            }
            transition={flying ? { duration: 1.25, ease: [0.76, 0, 0.24, 1] } : { duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* escuro: o topo no computador é branco (estilo MONO), por isso o logo do menu também é escuro */}
            <img src="/logo/qamar-logo-dark.webp" alt="" width={912} height={144} className="block h-auto w-full" />
          </motion.div>
          <motion.span
            className="mt-8 block h-px w-20 origin-center bg-[#221A16]/60"
            initial={{ scaleX: 0 }}
            animate={phase === "logo" ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={phase === "logo" ? { duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: 0.35 } : { duration: 0.35 }}
          />
          <motion.p
            className="mt-6 font-body text-xs uppercase tracking-[0.36em] text-black/60"
            initial={{ opacity: 0, y: 8 }}
            animate={phase === "logo" ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={phase === "logo" ? { duration: 0.8, delay: 0.6 } : { duration: 0.3 }}
          >
            Diga quanto quer receber
          </motion.p>
        </div>
      </div>
    </>
  );
}

// ── Entrada no telemóvel (inspirada na Emaar) ──
// Fundo escuro com a foto ao fundo, o logo aparece no centro, desenha-se uma linha
// dourada e surge a frase. Depois o logo encolhe e voa até ao lugar do logo no menu
// (canto superior esquerdo) enquanto o fundo se dissolve no topo do site.
const M_MOVE = 1800; // o logo começa a voar para o menu
const M_REVEAL = 2000; // o fundo começa a dissolver-se
const M_DONE = 3000; // fim: o logo do menu toma o lugar do logo da entrada

function IntroMobile({ onReveal, onDone }) {
  const [phase, setPhase] = useState("logo"); // logo → move → reveal
  const [flight, setFlight] = useState(null); // { x, y, scale }
  const logoRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("qamar-intro");

    const t1 = setTimeout(() => {
      // mede o logo do menu e calcula o voo (origem no canto superior esquerdo)
      const target = document.querySelector("[data-nav-logo]");
      const src = logoRef.current;
      if (target && src) {
        const a = src.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        setFlight({ x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width });
      }
      setPhase("move");
    }, M_MOVE);
    const t2 = setTimeout(() => {
      setPhase("reveal");
      onReveal();
    }, M_REVEAL);
    // o logo do menu entra (tem uma transição de 0,3 s) enquanto o da entrada
    // ainda está por cima, no mesmo sítio — assim não há nenhum instante sem logo
    const t3 = setTimeout(() => document.body.classList.remove("qamar-intro"), M_DONE);
    const t4 = setTimeout(onDone, M_DONE + 400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      document.body.classList.remove("qamar-intro");
    };
  }, [onDone, onReveal]);

  const moving = phase !== "logo";
  const revealing = phase === "reveal";

  return (
    <>
      {/* Fundo escuro com a foto — dissolve-se no topo do site */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[2000] overflow-hidden bg-[#120F0E]"
        animate={{ opacity: revealing ? 0 : 1 }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        aria-hidden="true"
      >
        <motion.img
          {...rimg(HERO_IMAGE_MOBILE)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.32, scale: 1 }}
          transition={{ duration: 2.6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
      </motion.div>

      {/* Logo, linha e frase — numa camada própria para o logo poder voar até ao menu */}
      <div
        className="pointer-events-none fixed inset-0 z-[2001] flex items-center justify-center px-8"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center text-center">
          <motion.img
            ref={logoRef}
            src="/logo/qamar-logo-light.webp"
            alt=""
            className="h-auto w-[72vw] max-w-[320px] will-change-transform"
            style={{ transformOrigin: "0 0" }}
            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={
              moving && flight
                ? { opacity: 1, x: flight.x, y: flight.y, scale: flight.scale, filter: "blur(0px)" }
                : moving
                  ? { opacity: 0 }
                  : { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }
            }
            transition={
              moving
                ? { duration: 1.1, ease: [0.76, 0, 0.24, 1] }
                : { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
            }
          />
          <motion.span
            className="mt-6 block h-px w-16 origin-center bg-gold"
            initial={{ scaleX: 0 }}
            animate={moving ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
            transition={moving ? { duration: 0.4 } : { duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: 1.05 }}
          />
          <motion.p
            className="mt-5 font-body text-[11px] uppercase tracking-[0.32em] text-white/80"
            initial={{ opacity: 0, y: 6 }}
            animate={moving ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }}
            transition={moving ? { duration: 0.35 } : { duration: 0.8, ease: "easeOut", delay: 1.45 }}
          >
            Diga quanto quer receber
          </motion.p>
        </div>
      </div>
    </>
  );
}

export function IntroHero() {
  // null = ainda não sabemos (evita piscar no primeiro render)
  const [showIntro, setShowIntro] = useState(null);
  const [revealed, setRevealed] = useState(false); // a cena já começou a entrar
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // a entrada com o logótipo corre sempre que se abre a página inicial
    const seen = false;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
    const run = !seen && !reduced;
    setShowIntro(run);
    if (!run) setRevealed(true);
  }, []);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [showIntro]);

  const reveal = React.useCallback(() => setRevealed(true), []);
  const finish = React.useCallback(() => {
    try {
      sessionStorage.setItem("qamar-intro", "1");
    } catch (e) {}
    setShowIntro(false);
  }, []);

  return (
    <>
      {/* Cobre a página até sabermos se a entrada corre (evita ver o hero por um instante) */}
      {showIntro === null && <div className="fixed inset-0 z-[2000] bg-[#221A16]" />}
      {/* entrada: preto, QAMAR grande e linha que abre o vídeo (computador e telemóvel) */}
      {showIntro && <IntroFilm onReveal={reveal} onDone={finish} />}

      {/* topo em vídeo: um scroll e o vídeo passa */}
      <HeroFilm ready={revealed} />
      {/* telemóvel: fotografia em ecrã inteiro com movimento 3D, scroll sempre livre */}
      <HeroMobile ready={revealed} />

    </>
  );
}
