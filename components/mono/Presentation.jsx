"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SANS } from "./heroes/sans";
import { img as rimg } from "@/lib/img";

// Vídeo de apresentação (vertical, 9:16): a Qamar apresentada por quem a fundou.
// Para o publicar basta pôr os ficheiros em public/video/:
//   apresentacao.mp4  (obrigatório) · apresentacao.jpg (capa) · apresentacao.vtt (legendas)
// app/page.jsx vê se existem e passa-os aqui. Sem vídeo, fica a capa com o aviso de que está a chegar.
// Com vídeo: começa sem som quando entra no ecrã; ao tocar, recomeça do início com som.
// As fotografias de cada um: public/real/andre.jpg e public/real/hugo.jpg (ao alto, 4:5). Até lá, o monograma.
const PEOPLE = [
  { id: "andre", initials: "AQ", name: "André Barbosa Queirós", role: "Finanças e processos", text: "Contratos, documentação, crédito e escritura." },
  { id: "hugo", initials: "HM", name: "Hugo Marques", role: "Compradores e visitas", text: "Visitas acompanhadas, propostas e negociação até ao CPCV." },
];

// Capa leve (o otimizador de imagens escolhe AVIF/WebP no tamanho certo).
const posterUrl = (p) => (p ? `/_next/image?url=${encodeURIComponent(p)}&w=828&q=80` : undefined);

function Player({ video }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false); // só pede o vídeo e a capa quando a secção se aproxima
  const [sound, setSound] = useState(false);

  // 1) a um ecrã de distância: liga a capa e o ficheiro (o vídeo é o original, sem perda de qualidade)
  useEffect(() => {
    const v = ref.current;
    if (!v || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, [near]);

  // 2) toca sozinho (sem som, como os browsers exigem) só quando a secção está no ecrã; pára ao sair
  useEffect(() => {
    const v = ref.current;
    if (!v || !near || sound) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, [near, sound]);

  // com som: ao sair do ecrã também pára
  useEffect(() => {
    const v = ref.current;
    if (!v || !sound) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && v.pause(), { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [sound]);

  const listen = () => {
    const v = ref.current;
    v.muted = false;
    v.currentTime = 0;
    setSound(true);
    v.play().catch(() => {});
    v.focus();
  };

  return (
    <>
      <video
        ref={ref}
        src={near ? video.src : undefined}
        poster={near ? posterUrl(video.poster) : undefined}
        muted={!sound}
        loop={!sound}
        controls={sound}
        playsInline
        preload={near ? "auto" : "none"}
        aria-label="Vídeo de apresentação da Qamar"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {video.captions && <track kind="captions" src={video.captions} srcLang="pt" label="Português" default />}
      </video>
      {!sound && (
        <button type="button" onClick={listen} aria-label="Ver o vídeo com som" className="group absolute inset-0 flex items-end p-5 text-left">
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="relative flex items-center gap-4 text-[17px] font-medium text-white">
            <span className="flex size-16 items-center justify-center rounded-full bg-[#F5F0EA] text-[#221A16] transition-transform duration-200 ease-out group-active:scale-95 [@media(hover:hover)]:group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
            </span>
            Ver com som
          </span>
        </button>
      )}
    </>
  );
}

export function Presentation({ video, photos = {} }) {
  return (
    <section id="quem-somos" className="silk-dark q-sheet scroll-mt-16 px-5 pb-12 pt-14 text-[#F5F0EA] md:px-[5vw] md:py-16" style={{ fontFamily: SANS }}>
      <div className="mx-auto flex max-w-[1400px] flex-col items-center text-center">
        <h2 className="max-w-[18ch] font-medium leading-[1.04] tracking-[-0.035em] text-white md:max-w-none" style={{ fontSize: "clamp(33px, 4.4vw, 72px)" }}>
          Conheça quem vai vender a sua casa.
        </h2>
        <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-[#DCCFC2] md:mt-6 md:text-[18px]">
          Fala sempre connosco, os fundadores. Cada venda passa pelas nossas mãos, do estudo de mercado à escritura.
        </p>
      </div>
      <div className="mx-auto mt-8 grid max-w-[1400px] grid-cols-1 gap-8 md:mt-12 md:grid-cols-12 md:items-center md:gap-10">
        <div className="q-nodock relative aspect-[9/16] w-full overflow-hidden rounded-[var(--q-r-lg)] bg-[#4E3D33] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] md:col-span-5 md:h-[min(84vh,820px)] md:w-auto">
          {video ? (
            <Player video={video} />
          ) : (
            <>
              <img {...rimg("/real/aveiro-canal-dourado.jpg", "(min-width: 768px) 40vw, 92vw")} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#221A16] via-[#221A16]/45 to-[#221A16]/25" />
              <p className="absolute inset-x-6 bottom-7 leading-[1.05]" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                <span className="block text-[44px] text-white">André &amp; Hugo</span>
                <span className="mt-3 block text-[16px] text-[#E4BA9E]" style={{ fontFamily: SANS }}>O vídeo de apresentação está a chegar</span>
              </p>
            </>
          )}
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ul className="grid grid-cols-2 gap-3 text-center md:gap-5">
            {PEOPLE.map((p) => (
              <li key={p.id}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--q-r)] border border-[#A89482]/25 bg-[#33271F] md:aspect-auto md:h-[min(34vh,320px)]">
                  {photos[p.id] ? (
                    <img {...rimg(photos[p.id], "(min-width: 768px) 24vw, 45vw")} alt={p.name} className="absolute inset-0 h-full w-full object-cover object-top" />
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 flex select-none items-center justify-center text-[#E4BA9E]/85" style={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "clamp(60px, 7vw, 110px)", letterSpacing: "0.02em" }}>
                      {p.initials}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-[18px] font-medium leading-tight tracking-[-0.015em] text-white md:text-[23px]">{p.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#DCCFC2] md:text-[16px]">
                  <span className="block text-[#E4BA9E]">{p.role}</span> {p.text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <Link href="/equipe" className="btn-lux btn-lux--ghost-light">Conhecer a equipa</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
