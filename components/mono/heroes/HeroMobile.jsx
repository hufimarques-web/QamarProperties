"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SANS } from "./sans";
import { FILM_INTROS } from "./FilmIntros";
import { img as rimg } from "@/lib/img";

// Topo do telemóvel: Aveiro visto do ar (Canal Central e Rossio), em vertical, a tocar em
// loop sem som. Limpo e leve: o vídeo tem ~1 MB, só é pedido no telemóvel e nunca com
// poupança de dados ou "reduzir movimento". Até ter imagem fica a capa (o mesmo plano).
// Movimento: só um assentar ao abrir e um parallax suave no scroll.
// Vídeo: Fábio Rocha, Pexels (licença gratuita), pexels.com/video/41404776

const EASE = [0.16, 1, 0.3, 1];
const POSTER = "/video/aveiro-mobile.jpg";
const VIDEO = "/video/aveiro-mobile.mp4";

export function HeroMobile({ ready = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const Intro = FILM_INTROS[0].C;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "28%"]);
  const textO = useTransform(p, [0, 0.4], [1, 0]);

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
      className="mono-root relative h-[100svh] min-h-[560px] overflow-hidden bg-[#221A16] text-white md:hidden"
      style={{ fontFamily: SANS }}
    >
      <h1 className="sr-only">Mais de 3 propostas em 30 dias. A Qamar traz compradores com crédito simulado à sua casa em Aveiro, sem comissão a somar.</h1>

      <motion.div className="absolute inset-0 will-change-transform" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { scale: 1.08 }}
          animate={{ scale: ready || reduced ? 1 : 1.08 }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <picture>
            {/* no computador esta secção está escondida: não descarrega a capa */}
            <source media="(min-width: 768px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
            <img
            {...rimg(POSTER)}
            loading="eager"
            fetchPriority="high"
            alt="Aveiro visto do ar: o Canal Central com moliceiros e as fachadas à volta"
            className="absolute inset-0 h-full w-full object-cover"
          />
          </picture>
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/90" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#221A16]/70 to-transparent" />
      </motion.div>

      <motion.div className="absolute inset-0 z-10" style={{ opacity: textO }}>
        <Intro ready={ready} />
      </motion.div>
    </section>
  );
}
