"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { img as rimg } from "@/lib/img";
import { CompactSim, openSeller } from "@/components/mono/Conversion";

// Página inicial ao estilo Emaar: scroll sempre nativo, sem nada preso ao scroll em JavaScript.
// O efeito vem da composição: ecrãs inteiros, capítulos escuros e painéis empilhados
// (position: sticky, feito pelo próprio browser) — por isso nunca trava nem treme.

export const SANS = "var(--font-sans), system-ui, -apple-system, sans-serif";
const SERIF = "var(--font-serif), Georgia, serif";
const EASE = [0.16, 1, 0.3, 1];

export const reveal = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 1, ease: EASE, delay },
});

export function Kicker({ children, light, className = "" }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.28em] ${light ? "text-white/70" : "text-neutral-600"} ${className}`}>{children}</p>
  );
}

// "Scroll para explorar" com uma linha que desce (como na Emaar)
export function ScrollCue({ light = true, label = "Scroll para explorar", className = "" }) {
  return (
    <div className={`pointer-events-none flex flex-col items-center gap-3 ${light ? "text-white/80" : "text-neutral-600"} ${className}`} aria-hidden="true">
      <span className="text-[10px] font-medium uppercase tracking-[0.3em]">{label}</span>
      <span className={`relative block h-10 w-px overflow-hidden ${light ? "bg-white/25" : "bg-black/15"}`}>
        <span className={`absolute inset-x-0 top-0 block h-1/2 ${light ? "bg-white" : "bg-[#0A0A0A]"} animate-[cueLine_2s_cubic-bezier(0.65,0,0.35,1)_infinite]`} />
      </span>
    </div>
  );
}

// ── 1. Topo: um só ecrã ──
const HELP = [
  { k: "Quero vender", d: "Quanto recebo?", onClick: () => openSeller({ view: "sim" }) },
  { k: "Quero comprar", d: "Quanto posso comprar?", href: "/oportunidades#simulador" },
  { k: "Estudo de mercado", d: "Grátis e sem compromisso", onClick: () => openSeller() },
];

export function HomeHero({ ready = true }) {
  const show = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.1, ease: EASE, delay },
  });
  return (
    <section id="topo" className="mono-root relative h-[100svh] min-h-[600px] overflow-hidden bg-white" style={{ fontFamily: SANS, viewTimelineName: "--hero" }}>
      {/* palavra QAMAR atrás da casa */}
      <div aria-hidden="true" className="q3d-hero-word pointer-events-none absolute inset-x-0 top-[17svh] flex justify-center md:top-[10vh]" style={{ animationTimeline: "--hero" }}>
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, y: "6%" }}
        animate={ready ? { opacity: 1, y: "0%" } : { opacity: 0, y: "6%" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
      >
        <span
          className="block select-none whitespace-nowrap font-light leading-[0.8] text-[#111]"
          style={{ fontFamily: SERIF, fontSize: "25.3vw", letterSpacing: "0.012em", paddingLeft: "0.012em" }}
        >
          QAMAR
        </span>
      </motion.div>
      </div>

      {/* casa recortada: visível desde o primeiro instante (LCP); entrada em 3D e inclinação ao sair */}
      <div className="absolute bottom-0 left-1/2 aspect-video h-[66svh] -translate-x-1/2 md:left-0 md:h-auto md:w-full md:translate-x-0">
        <div className="q3d-hero-house h-full w-full" style={{ perspective: 1100, animationTimeline: "--hero" }}>
        {/* a câmara entra rasante sobre o canal até à casa */}
        <motion.div
          className="h-full w-full"
          style={{ transformOrigin: "50% 100%" }}
          initial={{ rotateX: 22, y: "10%", scale: 1.25 }}
          animate={ready ? { rotateX: 0, y: "0%", scale: 1 } : { rotateX: 22, y: "10%", scale: 1.25 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        >
        <motion.img
          {...rimg("/mono/hero-cut.webp", "(max-width: 767px) 120svh, 100vw", 80)}
          fetchPriority="high"
          loading="eager"
          alt="Casa tradicional com azulejos junto a um canal de Aveiro"
          className="h-full w-full object-cover"
        />
        </motion.div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52svh] bg-gradient-to-t from-black/65 via-black/25 to-transparent md:h-[44vh]" />

      {/* título e barra "Como podemos ajudar?" (como a barra de pesquisa da Emaar) */}
      <div className="absolute inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-10 px-4 md:bottom-10 md:px-[5vw]">
        <div className="mx-auto max-w-[1400px]">
          <motion.p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/75" {...show(0.5)}>
            Parceiros imobiliários · Região de Aveiro
          </motion.p>
          <motion.h1
            className="mt-3 max-w-[18ch] font-normal leading-[1.08] tracking-[-0.015em] text-white [text-shadow:0_1px_24px_rgba(0,0,0,0.25)]"
            style={{ fontSize: "clamp(30px, 3.6vw, 56px)" }}
            {...show(0.65)}
          >
            Vender ou comprar casa, com tudo por escrito.
          </motion.h1>

          <motion.div className="mt-6 grid grid-cols-3 overflow-hidden border border-white/25 bg-black/30 backdrop-blur-md md:mt-8 md:max-w-[880px]" {...show(0.85)}>
            {HELP.map((h, i) => {
              const cls = `group flex min-h-[64px] flex-col justify-center px-3 py-3 text-left text-white transition-colors duration-300 hover:bg-white hover:text-[#0A0A0A] md:min-h-[76px] md:px-6 ${i > 0 ? "border-l border-white/20" : ""}`;
              const inner = (
                <>
                  <span className="text-[13px] font-medium md:text-[15px]">{h.k}</span>
                  <span className="mt-0.5 hidden text-[12px] opacity-70 sm:block">{h.d}</span>
                </>
              );
              return h.href ? (
                <a key={h.k} href={h.href} className={cls}>
                  {inner}
                </a>
              ) : (
                <button key={h.k} type="button" onClick={h.onClick} className={cls}>
                  {inner}
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
      <ScrollCue className="absolute bottom-6 right-[5vw] z-10 hidden md:flex" />
    </section>
  );
}

// ── Capítulo escuro: título centrado e "Scroll para explorar" ──
export function Chapter({ kicker, title, text, id }) {
  return (
    <section id={id} className="relative flex min-h-[78svh] items-center justify-center bg-[#0B0B0B] px-6 py-24 text-center text-white md:min-h-[86vh]" style={{ fontFamily: SANS }}>
      <div className="max-w-3xl">
        <motion.div {...reveal(0)}>
          <Kicker light>{kicker}</Kicker>
        </motion.div>
        <div style={{ perspective: 900 }}>
          <motion.h2
            className="mt-6 font-normal leading-[1.05] tracking-[-0.02em]"
            style={{ fontSize: "clamp(34px, 4.4vw, 68px)", transformOrigin: "50% 100%" }}
            initial={{ opacity: 0, rotateX: -70, y: 30 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.08 }}
          >
            {title}
          </motion.h2>
        </div>
        {text && (
          <motion.p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-white/75 md:text-[18px]" {...reveal(0.16)}>
            {text}
          </motion.p>
        )}
        <motion.div className="mt-12 flex justify-center" {...reveal(0.3)}>
          <ScrollCue />
        </motion.div>
      </div>
    </section>
  );
}

// ── Painéis empilhados (sticky nativo): cada etapa ocupa um ecrã e a seguinte desliza por cima ──
const STEPS = [
  { src: "/real/aveiro-moliceiros.jpg", alt: "Moliceiros no canal central de Aveiro", n: "01", t: "Estudo de mercado", d: "Vendas reais da zona, não anúncios. Recebe-o antes de nos dizer o seu valor." },
  { src: "/opt/estudar.jpg", alt: "Relatório da casa sobre a secretária", n: "02", t: "Relatório da casa", d: "Fiscalização feita por nós: o que está bem, o que não está e o que pode vir a dar problemas." },
  { src: "/real/apt-cozinha-mesa.jpg", alt: "Cozinha e sala de um apartamento", n: "03", t: "Orçamentos e dossier", d: "Orçamento de cada obra, documentos, certidões e pagamentos. Tudo num só dossier." },
  { src: "/real/apt-sala.jpg", alt: "Sala de um apartamento renovado", n: "04", t: "Janela de propostas", d: "Compradores com crédito simulado. Com vários interessados, propostas com data limite." },
  { src: "/opt/vender.jpg", alt: "Entrega das chaves na escritura", n: "05", t: "Escritura", d: "Recebe o valor que nos disse. Acompanhamos 3 meses a partir da escritura." },
];

function Panel({ s, i, total }) {
  const own = `--qp${i}`;
  const next = i < total - 1 ? `--qp${i + 1}` : null;
  return (
    <section
      className="sticky top-0 h-[100svh] overflow-hidden bg-black"
      style={{ zIndex: i + 1, viewTimelineName: own }}
      aria-label={`${s.n}. ${s.t}`}
    >
      {/* recua em profundidade enquanto o painel seguinte sobe por cima */}
      <div className="absolute inset-0" style={next ? { animationTimeline: next } : undefined} {...(next ? { className: "q3d-panel-out absolute inset-0" } : {})}>
        {/* sobe inclinado e endireita-se ao entrar */}
        <div className={`absolute inset-0 ${i > 0 ? "q3d-panel-in" : ""}`} style={i > 0 ? { animationTimeline: own } : undefined}>
          <img {...rimg(s.src)} alt={s.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
          <div className="absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] px-4 text-white md:bottom-16 md:px-[5vw]">
            <div className="mx-auto max-w-[1400px]" style={{ perspective: 900 }}>
              <motion.p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70" {...reveal(0.05, 16)}>
                Etapa {s.n} de 0{total}
              </motion.p>
              <motion.h3
                className="mt-3 font-normal leading-[1.02] tracking-[-0.02em]"
                style={{ fontSize: "clamp(40px, 5.6vw, 96px)", transformOrigin: "50% 100%" }}
                initial={{ opacity: 0, rotateX: -60, y: 24 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
              >
                {s.t}
              </motion.h3>
              <motion.p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-white/85 md:text-[18px]" {...reveal(0.25, 16)}>
                {s.d}
              </motion.p>
            </div>
          </div>
        </div>
      </div>
      {next && <div className="q3d-panel-shade pointer-events-none absolute inset-0 bg-black" style={{ animationTimeline: next }} />}
    </section>
  );
}

export function StackPanels() {
  return (
    <div className="relative" style={{ fontFamily: SANS, timelineScope: STEPS.map((_, i) => `--qp${i}`).join(", ") }}>
      {STEPS.map((s, i) => (
        <Panel key={s.n} s={s} i={i} total={STEPS.length} />
      ))}
    </div>
  );
}

// ── Faça as contas: texto + simulador lado a lado (creme) ──
export function SimSection() {
  return (
    <section id="contas" className="relative z-10 bg-[#F3F1EC] px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <motion.div className="md:col-span-5" {...reveal()}>
          <Kicker>Faça as contas</Kicker>
          <h2 className="mt-5 font-normal leading-[1.05] tracking-[-0.02em] text-[#0A0A0A]" style={{ fontSize: "clamp(34px, 3.8vw, 60px)" }}>
            Quanto recebe pela sua casa, ao euro.
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">
            Compare com o modelo habitual de comissão. Connosco, se vendermos pelo valor que nos disser, não paga comissão: a
            nossa remuneração é só o que conseguirmos acima.
          </p>
          <Link href="/ferramentas" className="mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#0A0A0A]">
            <span className="block h-px w-10 bg-[#0A0A0A]" />
            Todas as ferramentas
          </Link>
        </motion.div>
        <div className="q3d-rise-soft border border-neutral-200 bg-white p-5 md:col-span-6 md:col-start-7 md:p-10">
          <CompactSim />
        </div>
      </div>
    </section>
  );
}

// ── Relatório da casa: imagem + nota de relatório + texto ──
export function ReportSection() {
  return (
    <section className="bg-white px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10">
        <div className="q3d-rise relative md:col-span-7">
          <div className="overflow-hidden rounded-[2px] bg-neutral-100">
            <img {...rimg("/real/defeito-infiltracao.jpg", "(min-width: 768px) 58vw, 100vw")} alt="Teto com infiltração e estuque a cair" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 right-4 w-[min(320px,80%)] bg-white px-5 py-4 text-[#0A0A0A] shadow-[0_24px_60px_rgba(0,0,0,0.18)] md:-right-8 md:bottom-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-600">Relatório da casa · Exemplo</p>
            <p className="mt-2 text-[15px] font-medium leading-snug">Infiltração no teto da sala</p>
            <div className="mt-3 flex items-baseline justify-between border-t border-neutral-200 pt-3 text-[13px]">
              <span className="text-neutral-600">Reparação estimada</span>
              <span className="font-medium tabular-nums">2 800 €</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between text-[13px]">
              <span className="text-neutral-600">Orçamento de obra</span>
              <span className="font-medium">Incluído</span>
            </div>
          </div>
        </div>
        <motion.div className="pt-6 md:col-span-4 md:col-start-9 md:pt-0" {...reveal(0.1)}>
          <Kicker>Transparência</Kicker>
          <h2 className="mt-5 font-normal leading-[1.05] tracking-[-0.02em] text-[#0A0A0A]" style={{ fontSize: "clamp(32px, 3.4vw, 54px)" }}>
            Os defeitos, antes da visita.
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">
            Infiltrações, fissuras, obras por legalizar: o que encontrarmos vai por escrito, com a reparação estimada e o orçamento de
            obra, para agir de imediato se for preciso. Tudo é conhecido antes da escritura.
          </p>
          <Link href="/depoimentos" className="mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#0A0A0A]">
            <span className="block h-px w-10 bg-[#0A0A0A]" />
            Como trabalhamos
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
