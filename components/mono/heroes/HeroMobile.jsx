"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SANS } from "./sans";
import { FILM_INTROS } from "./FilmIntros";
import { img as rimg } from "@/lib/img";

// Topo do telemóvel, como a Emaar: vídeo vertical em ecrã inteiro, a tocar em loop, sem som.
// Ao abrir, o vídeo assenta (vem inclinado e de perto); com o scroll (sempre livre, nada
// fica preso) inclina-se para trás e afasta-se, enquanto o título sobe e desaparece.
// Até o vídeo ter imagem (ou com rede lenta / poupança de dados) fica a fotografia.

const EASE = [0.16, 1, 0.3, 1];
// o mesmo plano que abre o vídeo no computador, centrado na oliveira e na porta
const PHOTO = "/video/hero-poster.jpg";
// a visita à casa, em vertical (540×960, 7 s, 1 MB), feita a partir do vídeo do computador
const VIDEO = "/video/hero-mobile.mp4";

export function HeroMobile({ ready = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const Intro = FILM_INTROS[0].C;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotateX = useTransform(p, [0, 1], [0, reduced ? 0 : 14]);
  const scale = useTransform(p, [0, 1], [1, reduced ? 1 : 0.86]);
  const y = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "22%"]);
  const radius = useTransform(p, [0, 0.6], [0, 28]);
  const shade = useTransform(p, [0, 0.8], [0, 0.55]);
  const textY = useTransform(p, [0, 1], [0, reduced ? 0 : -160]);
  const textO = useTransform(p, [0, 0.45], [1, 0]);
  // o vídeo só é pedido no telemóvel (no computador esta secção está escondida)
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)").matches;
    const saver = navigator.connection && navigator.connection.saveData;
    if (small && !saver && !reduced) setSrc(VIDEO);
  }, [reduced]);

  return (
    <section
      ref={ref}
      data-hide-cta
      data-hide-nav="light"
      className="mono-root relative h-[100svh] min-h-[560px] overflow-hidden bg-[#F5F0EA] text-white md:hidden"
      style={{ fontFamily: SANS }}
    >
      <h1 className="sr-only">Mais de 3 propostas em 30 dias. A Qamar traz compradores com crédito simulado à sua casa em Aveiro, sem comissão a somar.</h1>

      {/* fotografia: com o scroll inclina-se para trás e afasta-se, como um cartão */}
      <div className="absolute inset-0" style={{ perspective: 1100 }}>
        <motion.div
          className="absolute inset-0 overflow-hidden"
          style={{ rotateX, scale, y, borderRadius: radius, transformOrigin: "50% 100%" }}
        >
          {/* ao abrir: vem de perto e inclinada, e assenta */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.22, rotateX: -10, y: "-3%" }}
            animate={ready ? { scale: 1, rotateX: 0, y: "0%" } : { scale: 1.22, rotateX: -10, y: "-3%" }}
            transition={{ duration: 2.4, ease: EASE }}
            style={{ transformPerspective: 1100 }}
          >
            {/* fotografia: aparece logo e fica enquanto o vídeo não tem imagem */}
            <img
              {...rimg(PHOTO)}
              loading="eager"
              fetchPriority="high"
              alt="Terraço coberto de uma casa com oliveira e sofás, ao fim da tarde"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "36% 50%" }}
            />
            {src && (
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onPlaying={() => setPlaying(true)}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
                style={{ opacity: playing ? 1 : 0 }}
              />
            )}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/85" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(34,26,22,0.45) 100%)" }} />
          <motion.div className="absolute inset-0 bg-[#221A16]" style={{ opacity: shade }} />
        </motion.div>
      </div>

      {/* título: sobe mais depressa do que a fotografia e desaparece */}
      <motion.div className="absolute inset-0 z-10" style={{ y: textY, opacity: textO }}>
        <Intro ready={ready} />
      </motion.div>

      {/* convite a descer */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-5 bottom-[calc(1.4rem+env(safe-area-inset-bottom))] z-10 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] text-white/70"
        style={{ opacity: textO }}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span>Aveiro</span>
        <span className="flex items-center gap-3">
          Deslize
          <span className="relative block h-8 w-px overflow-hidden bg-white/25">
            <motion.span
              className="absolute inset-x-0 top-0 block h-1/2 bg-[#E4BA9E]"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
            />
          </span>
        </span>
      </motion.div>
    </section>
  );
}
