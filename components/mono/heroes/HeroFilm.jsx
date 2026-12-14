"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SANS } from "./sans";
import { FILM_INTROS } from "./FilmIntros";
import { img as rimg } from "@/lib/img";

// Topo "filme": vídeo em ecrã inteiro, parado no primeiro plano, com o título.
// Basta um gesto de scroll (roda, trackpad, dedo ou tecla) e o vídeo corre até ao
// fim, com os capítulos a mudar em baixo; a página fica presa enquanto passa.
// Outro scroll durante o vídeo salta para o fim. No fim o vídeo encolhe para um
// retângulo e sai por cima, fica o fundo creme e entra o texto em serifa com uma
// fotografia pequena à direita (como na referência). Depois o scroll volta ao normal.

const EASE = [0.16, 1, 0.3, 1];
const SERIF = "var(--font-serif, 'Cormorant Garamond'), Georgia, serif";
// só os primeiros 13 s (a passagem acaba aos 12,5 s), sem som; só no computador
const VIDEO_LG = "/video/hero-1080.mp4";
const POSTER = "/video/hero-poster.jpg";
// último plano do vídeo (a sala): no fim encolhe até à fotografia de "A nossa promessa"
const END_FRAME = "/video/hero-end.jpg";
const RATE = 4.2; // velocidade a que o vídeo passa
const END_AT = 12.5; // acaba já dentro de casa, num plano parado da sala
// o vídeo é a visita de um comprador: chega, entra e vê a casa
const CHAPTERS = ["A chegada", "A entrada", "A visita"];
const CREAM = "#F5F0EA";
const IVORY = "#F5F0EA"; // branco quente, para assentar na luz do vídeo
// textura de grão (ruído SVG), para o vídeo parecer película
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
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
  const photoRef = useRef(null);
  const [grow, setGrow] = useState(null); // recorte inicial da fotografia que cresce
  const phaseRef = useRef("idle");
  const startedAt = useRef(0);
  const [phase, setPhase] = useState("idle"); // idle | playing | closing | done
  const [prog, setProg] = useState(0);
  const Intro = FILM_INTROS[0].C;
  const landRef = useRef(null); // imagem fixa que faz a passagem do vídeo para a caixa
  const shadeRef = useRef(null);
  const [landing, setLanding] = useState(false);
  const [src, setSrc] = useState(null); // escolhido no cliente, conforme o ecrã
  const [frameReady, setFrameReady] = useState(false); // o vídeo já tem imagem: esconde a capa
  useEffect(() => {
    // telemóvel: o topo é o HeroMobile (fotografia com movimento); o vídeo é só no computador
    if (!window.matchMedia("(max-width: 767px)").matches) setSrc(VIDEO_LG);
  }, []);

  const phaseAt = useRef(0); // quando mudou de fase (para ignorar a inércia do gesto anterior)
  const set = (p) => {
    phaseRef.current = p;
    phaseAt.current = performance.now();
    setPhase(p);
  };

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    if (window.matchMedia("(max-width: 767px)").matches) return; // sem vídeo nem scroll preso no telemóvel
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    new Image().src = END_FRAME;

    let closeTimer = 0;
    const finish = () => {
      if (phaseRef.current !== "playing" && phaseRef.current !== "idle") return;
      v.pause();
      if (v.duration) v.currentTime = Math.min(END_AT, v.duration - 0.05);
      setProg(1);
      if (reduced) {
        set("left");
        document.documentElement.style.overflow = "";
        return;
      }
      // no fim, a página desce sozinha e suavemente para a secção seguinte
      // (sem paragem intermédia: o topo encaixa direto no resto do site)
      // o último plano (a sala) encolhe até à fotografia da secção seguinte enquanto a
      // página desce: a casa visitada passa a ser a primeira fotografia da promessa
      const boxEl = document.querySelector("[data-promise-box]");
      const dist = sref.current.getBoundingClientRect().bottom;
      const b = boxEl?.getBoundingClientRect();
      const target = b && b.width > 0 ? { x: b.left, y: b.top - dist, w: b.width, h: b.height } : null;
      if (target) setLanding(true);
      set("gliding");
      closeTimer = setTimeout(() => {
        const from = window.scrollY;
        const to = from + sref.current.getBoundingClientRect().bottom;
        const t0 = performance.now();
        const D = target ? 1150 : 850;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const step = (now) => {
          const k = Math.min(1, (now - t0) / D);
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          window.scrollTo({ top: from + (to - from) * e, behavior: "instant" });
          const el = landRef.current;
          if (el && target) {
            el.style.left = `${target.x * e}px`;
            el.style.top = `${target.y * e}px`;
            el.style.width = `${W + (target.w - W) * e}px`;
            el.style.height = `${H + (target.h - H) * e}px`;
            if (shadeRef.current) shadeRef.current.style.opacity = String(1 - e);
          }
          if (k < 1) requestAnimationFrame(step);
          else {
            set("left");
            setLanding(false);
            document.documentElement.style.overflow = "";
          }
        };
        // o bloqueio por overflow impede o scroll do próprio código: solta-o e
        // trava os gestos pelos handlers (a fase atual ignora rodas e toques)
        document.documentElement.style.overflow = "";
        requestAnimationFrame(step);
      }, 60);
    };
    const start = () => {
      if (phaseRef.current !== "idle") return;
      if (reduced) return finish();
      // rede lenta (telemóvel): se o vídeo ainda não tem dados para tocar, não prende a página
      // à espera dele, segue logo para a secção seguinte
      if (v.readyState < 3) return finish();
      set("playing");
      startedAt.current = performance.now();
      const r = sref.current.getBoundingClientRect();
      if (Math.abs(r.top) > 1) window.scrollTo({ top: window.scrollY + r.top, behavior: "instant" });
      document.documentElement.style.overflow = "hidden";
      v.playbackRate = RATE;
      v.play().catch(finish);
      // timeupdate só chega ~4 vezes por segundo: mede mais vezes para parar no sítio certo
      let lastT = -1;
      let lastMove = performance.now();
      const watch = () => {
        if (phaseRef.current !== "playing") return;
        // se o vídeo encravar (a carregar) mais de 0,7 s, não deixa a página parada
        const now = performance.now();
        if (v.currentTime !== lastT) {
          lastT = v.currentTime;
          lastMove = now;
        } else if (now - lastMove > 700) {
          finish();
          return;
        }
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
    // saída do fecho: a fotografia cresce até encher o ecrã e a página desce para a secção seguinte
    const leave = () => {
      if (phaseRef.current !== "done") return;
      const sec = sref.current.getBoundingClientRect();
      const ph = photoRef.current?.getBoundingClientRect();
      const W = sec.width;
      const H = sec.height;
      const r =
        ph && ph.width > 0
          ? { t: ph.top - sec.top, r: sec.right - ph.right, b: sec.bottom - ph.bottom, l: ph.left - sec.left }
          : { t: H * 0.3, r: W * 0.2, b: H * 0.3, l: W * 0.2 };
      setGrow(`inset(${r.t}px ${r.r}px ${r.b}px ${r.l}px)`);
      set("leaving");
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => {
        // desce suavemente até ao início da secção seguinte
        const from = window.scrollY;
        const to = from + sref.current.getBoundingClientRect().bottom;
        const t0 = performance.now();
        const D = 900;
        const step = (now) => {
          const k = Math.min(1, (now - t0) / D);
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          window.scrollTo({ top: from + (to - from) * e, behavior: "instant" });
          if (k < 1) requestAnimationFrame(step);
          else {
            set("left");
            document.documentElement.style.overflow = "";
          }
        };
        // o bloqueio por overflow impede o scroll do próprio código: solta-o e
        // trava os gestos pelos handlers (a fase atual ignora rodas e toques)
        document.documentElement.style.overflow = "";
        requestAnimationFrame(step);
      }, 950);
    };

    // um gesto é "novo" quando há uma pausa antes dele (a inércia do trackpad não conta)
    let lastWheel = 0;
    let gestureStart = 0;
    const onWheel = (e) => {
      const now = performance.now();
      if (now - lastWheel > 220) gestureStart = now;
      lastWheel = now;
      // gesto começado depois da última mudança de fase (e com a fase já assente)
      const fresh = gestureStart > phaseAt.current + 150;
      const p = phaseRef.current;
      if (p === "closing" || p === "leaving" || p === "gliding") {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (p === "done" && atTop() && e.deltaY > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (fresh) leave();
        return;
      }
      if (p === "playing") {
        e.preventDefault();
        e.stopImmediatePropagation();
        // um segundo gesto (não a inércia do primeiro) salta para o fim
        if (e.deltaY > 0 && fresh) finish();
        return;
      }
      if (p === "idle" && atTop() && e.deltaY > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        start();
      }
    };
    let ty = 0;
    let touchAt = 0;
    const onTouchStart = (e) => {
      ty = e.touches[0].clientY;
      touchAt = performance.now();
    };
    const onTouchMove = (e) => {
      const p = phaseRef.current;
      const dy = ty - e.touches[0].clientY;
      if (p === "closing" || p === "leaving" || p === "gliding") {
        e.preventDefault();
        return;
      }
      if (p === "done" && atTop() && dy > 12) {
        e.preventDefault();
        if (touchAt > phaseAt.current + 150) leave();
        return;
      }
      if (p === "playing") {
        e.preventDefault();
        if (dy > 40 && touchAt > phaseAt.current + 150) finish();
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
      if (p === "gliding" || p === "leaving" || p === "closing") {
        e.preventDefault();
        return;
      }
      if (p === "playing") {
        e.preventDefault();
        finish();
      } else if (p === "done" && atTop()) {
        e.preventDefault();
        leave();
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
      if (end - v.currentTime <= 0.04) finish();
    };

    // ao voltar a subir até ao topo depois da passagem, o topo volta ao início (vídeo no primeiro plano)
    const onScrollBack = () => {
      if (phaseRef.current !== "left") return;
      const r = sref.current?.getBoundingClientRect();
      if (r && r.top >= -2) {
        v.pause();
        v.currentTime = 0;
        setProg(0);
        setGrow(null);
        set("idle");
      }
    };
    window.addEventListener("scroll", onScrollBack, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey, { capture: true });
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", finish);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScrollBack);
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
  const closed = phase === "closing" || phase === "done" || phase === "leaving";
  const out = phase === "leaving";

  return (
    <section
      ref={sref}
      id="hero-desktop"
      data-hide-cta
      data-hide-nav={phase === "done" || phase === "leaving" || phase === "left" || phase === "gliding" ? "dark" : "light"}
      className="mono-root relative hidden h-[100svh] min-h-[600px] overflow-hidden text-white md:block md:h-screen"
      style={{ fontFamily: SANS, backgroundColor: closed || phase === "gliding" || phase === "left" ? CREAM : "#221A16", transition: "background-color 0.6s" }}
    >
      {/* vídeo: no fecho encolhe para um retângulo e depois para uma faixa no topo */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{
          clipPath: closed
            ? ["inset(0% 0% 0% 0%)", "inset(9% 9% 26% 9%)", "inset(9% 9% 90% 9%)"]
            : "inset(0% 0% 0% 0%)",
          opacity: phase === "done" || out ? 0 : landing || phase === "left" ? 0 : 1,
        }}
        transition={{ clipPath: { duration: 1.1, ease: CUT, times: [0, 0.45, 1] }, opacity: { duration: landing ? 0 : 0.3 } }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: ready ? 1 : 1.12 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          {/* parado, o plano aproxima-se muito devagar (dá vida sem distrair) */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: phase === "idle" && ready ? 1.07 : 1 }}
            transition={{ duration: phase === "idle" ? 22 : 1.2, ease: phase === "idle" ? "linear" : EASE }}
          >
            <video ref={vref} src={src || undefined} muted playsInline preload="auto" onLoadedData={() => setFrameReady(true)} className="h-full w-full object-cover" />
            {/* capa (o primeiro plano do vídeo), no tamanho certo para cada ecrã, até o vídeo ter imagem */}
            <picture>
              {/* no telemóvel esta secção está escondida: não descarrega a capa */}
              <source media="(max-width: 767px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
              <img
              {...rimg(POSTER)}
              loading="eager"
              fetchPriority="high"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
              style={{ opacity: frameReady ? 0 : 1 }}
            />
            </picture>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/80 md:via-black/10 md:to-black/70" />
          {/* computador: sombra suave à esquerda, onde está o texto */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/35 via-black/5 to-transparent md:block" />
          {/* vinheta, como numa lente */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 42%, transparent 55%, rgba(0,0,0,0.38) 100%)" }} />
          {/* grão de película, muito leve */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
            style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }}
          />
        </motion.div>
      </motion.div>

      {/* no fim, o vídeo desvanece para o creme da secção seguinte: a costura desaparece */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15]"
        style={{ backgroundColor: CREAM }}
        initial={false}
        animate={{ opacity: phase === "gliding" || phase === "left" ? 1 : 0 }}
        transition={{ duration: phase === "gliding" ? 0.75 : 0.3, ease: "easeInOut" }}
      />

      <h1 className="sr-only">Mais de 3 propostas em 30 dias. A Qamar traz compradores com crédito simulado à sua casa em Aveiro, sem comissão a somar.</h1>

      {/* abertura: capítulo, título em serifa (segunda linha em itálico e recuada) e texto */}
      <AnimatePresence>
        {phase === "idle" && (
          <motion.div
            key="intro"
            className="absolute inset-0 z-10"
            exit={{ opacity: 0, y: -24, filter: "blur(6px)", transition: { duration: 0.8, ease: EASE } }}
          >
            <Intro ready={ready} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* fecho: fundo creme, texto em serifa com linhas alternadas e fotografia à direita */}
      {closed && (
        <div className="absolute inset-0 z-10 flex items-start px-5 pt-[calc(6.5rem+env(safe-area-inset-top))] text-[#221A16] md:items-center md:px-[6vw] md:pt-0">
          <motion.div className="w-full md:w-[64%]" animate={{ opacity: out ? 0 : 1, y: out ? -30 : 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <motion.p
              className="mb-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-[#4E3D33] md:text-[11px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <span className="h-px w-8 bg-[#4E3D33]/60" />
              02 — A forma Qamar
            </motion.p>
            <div className="leading-[1.08]" style={{ fontFamily: SERIF, fontSize: "clamp(30px, 4.3vw, 78px)" }}>
              {CLOSE_LINES.map(([t, indent], k) => (
                <motion.span
                  key={t}
                  className={`block ${indent ? "pl-[0.6em] md:pl-[1.1em]" : ""}`}
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.55 + k * 0.09 }}
                >
                  {ital(t)}
                </motion.span>
              ))}
            </div>
            <motion.p
              className="mt-6 max-w-[48ch] text-[14px] leading-relaxed text-[#4E3D33] md:mt-10 md:text-[15px]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9, ease: EASE }}
            >
              A Qamar estuda o mercado, fotografa e mostra a casa por nossa conta, e só ganha acima do valor que nos disser.
            </motion.p>
          </motion.div>
          <motion.div
            ref={photoRef}
            className="absolute bottom-[calc(6.5rem+env(safe-area-inset-bottom))] right-5 aspect-[3/4] w-[36vw] overflow-hidden md:bottom-auto md:right-[6vw] md:top-1/2 md:w-[min(20vw,300px)] md:-translate-y-1/2"
            initial={{ opacity: 0, y: 60, clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.2, ease: CUT, delay: 0.8 }}
          >
            <img src="/casas/sala.jpg" alt="Sala com luz natural" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      )}

      {/* a fotografia do fecho cresce até encher o ecrã (passagem para a secção seguinte) */}
      {out && grow && (
        <motion.div
          className="absolute inset-0 z-20 overflow-hidden"
          initial={{ clipPath: grow }}
          animate={{ clipPath: "inset(0px 0px 0px 0px)" }}
          transition={{ duration: 0.95, ease: CUT }}
        >
          <motion.img
            src="/casas/sala.jpg"
            alt=""
            className="h-full w-full object-cover"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
        </motion.div>
      )}

      {/* "scroll" ao centro, com a linha a correr */}
      <motion.div
        className="absolute bottom-[calc(1.75rem+env(safe-area-inset-bottom))] right-5 z-10 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.38em] text-[#F5F0EA]/80 md:inset-x-0 md:bottom-[9vh] md:flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready && !closed ? 1 : 0 }}
        transition={{ delay: closed ? 0 : 0.9, duration: closed ? 0.3 : 1 }}
      >
        <span>{phase === "playing" ? "A ver a casa" : "Scroll"}</span>
        <span className="relative hidden h-10 w-px overflow-hidden bg-white/25 md:block">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-white" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.div>

      {/* em baixo à esquerda: número e nome do capítulo; a linha enche com o vídeo */}
      <motion.div
        className="absolute bottom-[calc(1.75rem+env(safe-area-inset-bottom))] left-5 z-10 md:bottom-8 md:left-[5vw]"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready && !closed ? 1 : 0 }}
        transition={{ delay: closed ? 0 : 0.9, duration: closed ? 0.3 : 1 }}
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={chapter}
            className="flex items-center gap-4 text-[10px] font-normal uppercase tracking-[0.38em] text-[#F5F0EA]/80"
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

      {/* passagem: o último plano, fixo no ecrã, encolhe até à caixa da fotografia da promessa */}
      {landing &&
        createPortal(
          <div ref={landRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-40 h-screen w-screen overflow-hidden">
            <img src={END_FRAME} alt="" className="h-full w-full object-cover" />
            <div ref={shadeRef} className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/80 md:via-black/10 md:to-black/70" />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-black/35 via-black/5 to-transparent md:block" />
              <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 42%, transparent 55%, rgba(0,0,0,0.38) 100%)" }} />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
