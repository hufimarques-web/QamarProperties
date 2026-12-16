"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SANS } from "./sans";
import { FILM_INTROS } from "./FilmIntros";
import { img as rimg } from "@/lib/img";

// Topo do site (telemóvel e computador), ao estilo Emaar: uma montagem de 11,6 s em loop,
// sem som, da cidade para dentro de casa: os moliceiros no Canal Central (4K),
// o Canal visto da ponte, uma cozinha e uma sala (cortes de ~3 s com fundido de 0,6 s).
// Cada plano foi reamostrado a 30 fps com passos de movimento iguais (fluxo ótico), para a
// câmara andar sempre à mesma velocidade, e tratado em cor para a paleta do site (sombras
// mocha, altas luzes leite, saturação contida, vinheta suave).
// Alta qualidade em todos os browsers: AV1 primeiro, HEVC para iPhone/Safari sem AV1, H.264
// para os restantes. Telemóvel 1080x1920 (AV1 ~7,1 MB, HEVC ~6,5 MB, H.264 ~8,1 MB);
// computador 1920x1080 (AV1 ~9,1 MB, HEVC ~8,9 MB, H.264 ~11 MB). Nunca é pedida com
// poupança de dados ou "reduzir movimento"; até ter imagem fica a capa (o primeiro fotograma).
// Movimento da página: só um assentar ao abrir e parallax suave no scroll (scroll livre).
// Vídeos do Pexels (licença gratuita): Valmir Zanellato 39611707, Maurice Supple 31384481,
// Cá Bảo 41352461, Abdullah 10135156.

const EASE = [0.16, 1, 0.3, 1];
const POSTER_M = "/video/aveiro-topo.jpg";
const POSTER_D = "/video/aveiro-topo-h.jpg";
const VIDEO_M = [
  { src: "/video/aveiro-topo-av1.mp4", type: 'video/mp4; codecs="av01.0.08M.08"' },
  { src: "/video/aveiro-topo-hevc.mp4", type: 'video/mp4; codecs="hvc1"' },
  { src: "/video/aveiro-topo.mp4", type: "video/mp4" },
];
const VIDEO_D = [
  { src: "/video/aveiro-topo-h-av1.mp4", type: 'video/mp4; codecs="av01.0.08M.08"' },
  { src: "/video/aveiro-topo-h-hevc.mp4", type: 'video/mp4; codecs="hvc1"' },
  { src: "/video/aveiro-topo-h.mp4", type: "video/mp4" },
];

export function HeroMontage({ ready = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const Intro = FILM_INTROS[0].C;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "28%"]);
  const textO = useTransform(p, [0, 0.4], [1, 0]);

  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const saver = navigator.connection && navigator.connection.saveData;
    if (saver || reduced) return;
    setSrc(window.matchMedia("(max-width: 767px)").matches ? VIDEO_M : VIDEO_D);
  }, [reduced]);

  // fim do vídeo: em vez do corte seco do `loop` (parecia piscar), o último plano funde-se na capa,
  // que é exatamente o primeiro fotograma; o vídeo recomeça por baixo e volta sem se notar
  const onEnded = (e) => {
    const v = e.currentTarget;
    setPlaying(false);
    setTimeout(() => {
      if (!v.isConnected) return;
      v.currentTime = 0;
      v.play().catch(() => {});
    }, 750);
  };

  // o vídeo dura mais de 5 s: quem quiser pode pará-lo
  const video = useRef(null);
  const [stopped, setStopped] = useState(false);
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (stopped) v.play().catch(() => {});
    else v.pause();
    setStopped(!stopped);
  };

  const pd = rimg(POSTER_D);

  return (
    <section
      ref={ref}
      data-hide-cta
      data-hide-nav="light"
      className="mono-root relative h-[100svh] min-h-[560px] overflow-hidden bg-[#221A16] text-white md:h-screen md:min-h-[600px]"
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
          {/* capa: cada ecrã descarrega só a sua (vertical no telemóvel, horizontal no computador) */}
          <picture>
            <source media="(min-width: 768px)" srcSet={pd.srcSet} sizes={pd.sizes} />
            <img
              {...rimg(POSTER_M)}
              loading="eager"
              fetchPriority="high"
              alt="Moliceiros parados no Canal Central de Aveiro, com as fachadas à volta, a abrir uma sequência de interiores de casas"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          {src && (
            <video
              ref={video}
              src={typeof src === "string" ? src : undefined}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              onPlaying={() => setPlaying(true)}
              onEnded={onEnded}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
              style={{ opacity: playing ? 1 : 0 }}
            >
              {Array.isArray(src) && src.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
            </video>
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/90 md:from-black/45 md:via-black/15 md:to-black/75" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#221A16]/70 to-transparent" />
        {/* computador: sombra suave à esquerda, onde está o texto */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/35 via-black/5 to-transparent md:block" />
      </motion.div>

      <motion.div className="absolute inset-0 z-10" style={{ opacity: textO }}>
        <Intro ready={ready} />
      </motion.div>
      {src && (
        <motion.button
          type="button"
          onClick={toggle}
          aria-label={stopped ? "Retomar o vídeo de fundo" : "Parar o vídeo de fundo"}
          style={{ opacity: textO }}
          className="absolute bottom-[calc(5.2rem+env(safe-area-inset-bottom))] right-5 z-20 flex size-11 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white md:bottom-24 md:right-[4vw]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            {stopped ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </motion.button>
      )}
    </section>
  );
}
