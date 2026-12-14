"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SANS } from "./sans";
import { FILM_INTROS } from "./FilmIntros";
import { img as rimg } from "@/lib/img";

// Topo do telemóvel: limpo e leve. Uma fotografia parada em ecrã inteiro com o título.
// Só dois movimentos, ambos baratos (transform e opacidade, sem loops):
// ao abrir a fotografia assenta uma vez; com o scroll (sempre livre) desce um pouco
// mais devagar do que a página e o título desaparece.

const EASE = [0.16, 1, 0.3, 1];
// o mesmo plano que abre o vídeo no computador, centrado na oliveira e na porta
const PHOTO = "/video/hero-poster.jpg";

export function HeroMobile({ ready = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const Intro = FILM_INTROS[0].C;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // a fotografia fica para trás (parallax suave) e o título sai primeiro
  const y = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "28%"]);
  const textO = useTransform(p, [0, 0.4], [1, 0]);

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
        {/* ao abrir: vem um pouco de perto e assenta, uma só vez */}
        <motion.img
          {...rimg(PHOTO)}
          loading="eager"
          fetchPriority="high"
          alt="Terraço coberto de uma casa com oliveira e sofás, ao fim da tarde"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "36% 50%" }}
          initial={reduced ? false : { scale: 1.08 }}
          animate={{ scale: ready || reduced ? 1 : 1.08 }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/80" />
      </motion.div>

      <motion.div className="absolute inset-0 z-10" style={{ opacity: textO }}>
        <Intro ready={ready} />
      </motion.div>
    </section>
  );
}
