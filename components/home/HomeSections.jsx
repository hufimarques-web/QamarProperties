"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { img as rimg } from "@/lib/img";
import { ArtEstudo, ArtRelatorio, ArtDossier, ArtPropostas, ArtEscritura, ArtContas } from "./StepArt";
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
    <div className={`pointer-events-none flex flex-col items-start gap-3 ${light ? "text-white/80" : "text-neutral-600"} ${className}`} aria-hidden="true">
      <span className="text-[10px] font-medium uppercase tracking-[0.3em]">{label}</span>
      <span className={`relative block h-10 w-px overflow-hidden ${light ? "bg-white/25" : "bg-black/15"}`}>
        <span className={`absolute inset-x-0 top-0 block h-1/2 ${light ? "bg-white" : "bg-[#221A16]"} animate-[cueLine_2s_cubic-bezier(0.65,0,0.35,1)_infinite]`} />
      </span>
    </div>
  );
}

// ── 1. Topo (assinatura Qamar + barra Emaar) ──
// A palavra QAMAR atrás da casa. Com o scroll, a casa aproxima-se e fecha-se numa coluna,
// sobem quatro fotografias dos lados, a palavra recua e o logótipo aparece no menu.
// Tudo com animações de scroll do próprio browser (CSS, na GPU): sem JavaScript por frame.
// Sem suporte, o topo fica num ecrã normal e estático.
const HELP = [
  { k: "Quero vender", d: "Quanto recebo?", onClick: () => openSeller({ view: "sim" }) },
  { k: "Quero comprar", d: "Quanto posso comprar?", href: "/oportunidades#simulador" },
  { k: "Estudo de mercado", d: "Grátis e sem compromisso", onClick: () => openSeller() },
];

// colunas laterais: posição no computador (md:) e no telemóvel
const SIDES = [
  { src: "/real/lisboa-azulejo.jpg", alt: "Prédio de habitação com fachada de azulejo", cls: "left-[2vw] top-[16%] bottom-[49.25%] w-[24vw] md:left-[calc(50%-50vw)] md:top-[12%] md:bottom-[6%] md:w-[19vw]", d: "q-side-far" },
  { src: "/real/apt-cozinha.jpg", alt: "Cozinha de um apartamento com azulejo verde", cls: "left-[2vw] top-[51.75%] bottom-[14%] w-[24vw] md:left-[calc(50%-29.75vw)] md:top-[12%] md:bottom-[6%] md:w-[19vw]", d: "q-side-near" },
  { src: "/real/apt-sala-mesa.jpg", alt: "Sala e cozinha de um apartamento", cls: "left-[74vw] top-[51.75%] bottom-[14%] w-[24vw] md:left-[calc(50%+10.75vw)] md:top-[12%] md:bottom-[6%] md:w-[19vw]", d: "q-side-near" },
  { src: "/real/aveiro-canal-fachadas.jpg", alt: "Fachadas junto ao canal central de Aveiro", cls: "left-[74vw] top-[16%] bottom-[49.25%] w-[24vw] md:left-[calc(50%+31vw)] md:top-[12%] md:bottom-[6%] md:w-[19vw]", d: "q-side-far" },
];

export function HomeHero({ ready = true }) {
  const show = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.1, ease: EASE, delay },
  });
  return (
    <section id="topo" className="q-hero mono-root relative bg-leite" style={{ fontFamily: SANS, viewTimelineName: "--hero" }}>
      <div className="q-hero-stick relative h-[100svh] min-h-[600px] overflow-hidden">
        {/* coluna do meio: a cena inteira, recortada com o scroll */}
        <div className="q-hero-clip absolute inset-0 bg-white">
          {/* palavra QAMAR atrás da casa */}
          <div aria-hidden="true" className="q-hero-word pointer-events-none absolute inset-x-0 top-[17svh] flex justify-center md:top-[10vh]">
            <motion.span
              className="block select-none whitespace-nowrap font-light leading-[0.8] text-[#111]"
              style={{ fontFamily: SERIF, fontSize: "25.3vw", letterSpacing: "0.012em", paddingLeft: "0.012em" }}
              initial={{ opacity: 0, y: "6%" }}
              animate={ready ? { opacity: 1, y: "0%" } : { opacity: 0, y: "6%" }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            >
              QAMAR
            </motion.span>
          </div>

          {/* casa recortada: visível desde o primeiro instante (LCP); câmara 3D na entrada, zoom com o scroll */}
          <div className="absolute bottom-0 left-1/2 aspect-video h-[66svh] -translate-x-1/2 md:left-0 md:h-auto md:w-full md:translate-x-0">
            <div className="q-hero-zoom h-full w-full" style={{ perspective: 1100 }}>
              <motion.div
                className="h-full w-full"
                style={{ transformOrigin: "50% 100%" }}
                initial={{ rotateX: 22, y: "10%", scale: 1.25 }}
                animate={ready ? { rotateX: 0, y: "0%", scale: 1 } : { rotateX: 22, y: "10%", scale: 1.25 }}
                transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  {...rimg("/mono/hero-cut.webp", "(max-width: 767px) 120svh, 100vw", 80)}
                  fetchPriority="high"
                  loading="eager"
                  alt="Casa tradicional com azulejos junto a um canal de Aveiro"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* título e barra "Como podemos ajudar?" (como a barra de pesquisa da Emaar) */}
          <div className="q-hero-ui">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62svh] bg-gradient-to-t from-black/85 via-black/50 to-transparent md:h-[56vh]" />
            <div className="absolute inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-10 px-4 md:bottom-10 md:px-[5vw]">
              <div className="mx-auto max-w-[1400px]">
                <motion.p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]" {...show(0.5)}>
                  Parceiros imobiliários · Região de Aveiro
                </motion.p>
                <motion.h1
                  className="mt-3 max-w-[18ch] font-normal leading-[1.08] tracking-[-0.015em] text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.55)]"
                  style={{ fontSize: "clamp(30px, 3.6vw, 56px)" }}
                  {...show(0.65)}
                >
                  Vender ou comprar casa, com tudo por escrito.
                </motion.h1>
                <motion.div className="mt-6 grid grid-cols-3 overflow-hidden border border-white/25 bg-black/30 backdrop-blur-md md:mt-8 md:max-w-[880px]" {...show(0.85)}>
                  {HELP.map((h, i) => {
                    const cls = `group flex min-h-[64px] flex-col justify-center px-3 py-3 text-left text-white transition-colors duration-300 hover:bg-white hover:text-[#221A16] md:min-h-[76px] md:px-6 ${i > 0 ? "border-l border-white/20" : ""}`;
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
          </div>
        </div>

        {/* quatro fotografias que sobem dos lados (só com suporte de animação de scroll) */}
        {SIDES.map((img) => (
          <div key={img.src} className={`q-side ${img.d} absolute overflow-hidden bg-neutral-100 ${img.cls}`} aria-hidden="true">
            <img {...rimg(img.src, "(min-width: 768px) 20vw, 26vw")} loading="eager" fetchPriority="low" alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 2. As três frases (assinatura Qamar): sobem uma a uma, presas ao ecrã ──
const PHRASES = ["Combinamos quanto recebe.", "+ de 3 propostas em 30 dias.", "Sem comissão a somar."];

export function PhrasesScene() {
  return (
    <section className="q-phr mono-root relative bg-leite" style={{ fontFamily: SANS, viewTimelineName: "--phr" }}>
      <div className="q-phr-stick flex flex-col items-center justify-center gap-10 px-4 py-24">
        {PHRASES.map((t, i) => (
          <h2
            key={t}
            className={`q-phr-${i + 1} text-center font-normal tracking-[-0.03em] text-[#221A16]`}
            style={{ fontSize: "clamp(40px, 5.6vw, 96px)", lineHeight: 1 }}
          >
            {t}
          </h2>
        ))}
      </div>
    </section>
  );
}

// ── Capítulo escuro: título centrado e "Scroll para explorar" ──
export function Chapter({ kicker, title, text, id }) {
  return (
    <section id={id} className="relative bg-[#221A16] px-5 pb-10 pt-14 text-white md:px-[5vw] md:pb-14 md:pt-24" style={{ fontFamily: SANS }}>
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div {...reveal(0)}>
          <Kicker light>{kicker}</Kicker>
        </motion.div>
        <div style={{ perspective: 900 }}>
          <motion.h2
            className="mt-6 max-w-3xl font-normal leading-[1.05] tracking-[-0.02em]"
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
          <motion.p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/75 md:text-[18px]" {...reveal(0.16)}>
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}

// ── Painéis empilhados (sticky nativo): cada etapa ocupa um ecrã e a seguinte desliza por cima ──
const STEPS = [
  { art: ArtEstudo, n: "01", t: "Estudo de mercado", d: "Vendas reais da zona, não anúncios. Recebe-o antes de combinarmos o valor." },
  { art: ArtRelatorio, n: "02", t: "Relatório da casa", d: "Fiscalização feita por nós: o que está bem, o que não está e o que pode vir a dar problemas." },
  { art: ArtDossier, n: "03", t: "Orçamentos e dossier", d: "Orçamento de cada obra, documentos, certidões e pagamentos. Tudo num só dossier." },
  { art: ArtPropostas, n: "04", t: "Janela de propostas", d: "Compradores com crédito simulado. Com vários interessados, propostas com data limite." },
  { art: ArtEscritura, n: "05", t: "Escritura", d: "Recebe o valor líquido combinado. Acompanhamos 3 meses a partir da escritura." },
];

function Panel({ s, i, total, id, label }) {
  const own = `--${id}${i}`;
  const next = i < total - 1 ? `--${id}${i + 1}` : null;
  return (
    <section
      className="sticky top-0 h-[100svh] overflow-hidden rounded-t-[28px] bg-black md:relative md:rounded-b-[var(--q-r-lg)] md:mx-[1.5vw] md:mb-[1.5vw] md:h-[88vh] md:rounded-[var(--q-r-lg)]"
      style={{ zIndex: i + 1, viewTimelineName: own }}
      aria-label={`${s.n}. ${s.t}`}
    >
      {/* recua em profundidade enquanto o painel seguinte sobe por cima */}
      <div className="absolute inset-0" style={next ? { animationTimeline: next } : undefined} {...(next ? { className: "q3d-panel-out absolute inset-0" } : {})}>
        {/* sobe inclinado e endireita-se ao entrar */}
        <div className={`absolute inset-0 ${i > 0 ? "q3d-panel-in" : ""}`} style={i > 0 ? { animationTimeline: own } : undefined}>
          {s.art ? (
            <div className="q3d-depth absolute inset-0" style={{ background: "radial-gradient(75% 75% at 50% 40%, #5A473C 0%, #33271F 55%, #1A1411 100%)" }}>
              {/* telemóvel: o desenho enche o ecrã; computador: aparece inteiro, sem cortar em cima */}
              <div className="q-art-short absolute inset-0 md:hidden">
                <s.art fit="slice" />
              </div>
              <div className="absolute inset-0 hidden md:block">
                <s.art fit="meet" />
              </div>
            </div>
          ) : (
            <picture>
              {/* telemóvel: fotografia ao alto, para as pessoas caberem inteiras */}
              {s.srcM && <source media="(min-width: 768px)" srcSet={rimg(s.src).srcSet} sizes="100vw" />}
              <img {...rimg(s.srcM || s.src)} loading="lazy" alt={s.alt} className="q3d-depth absolute inset-0 h-full w-full object-cover md:!object-center" style={s.pos ? { objectPosition: s.pos } : undefined} />
            </picture>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20 md:from-black/75 md:via-black/15 md:to-black/25" />
          {/* fotografias claras: sombra mais forte atrás do texto */}
          {s.src && <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#1A1411] via-[#1A1411]/75 to-transparent md:h-[60%] md:via-[#1A1411]/40" />}
          <div className="absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] px-5 text-white md:bottom-16 md:px-[5vw]">
            <div className="mx-auto max-w-[1400px]" style={{ perspective: 900 }}>
              <motion.p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/85" {...reveal(0.05, 16)}>
                {label} {s.n} de 0{total}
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
              {s.cta && (
                <motion.div className="mt-6" {...reveal(0.35, 16)}>
                  {s.href ? (
                    <Link href={s.href} className="btn-lux btn-lux--rose">{s.cta}</Link>
                  ) : (
                    <button type="button" onClick={s.action} className="btn-lux btn-lux--rose">{s.cta}</button>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
      {next && <div className="q3d-panel-shade pointer-events-none absolute inset-0 bg-black" style={{ animationTimeline: next }} />}
    </section>
  );
}

function Stack({ items, id, label }) {
  return (
    <div className="relative bg-[#221A16]" style={{ fontFamily: SANS, timelineScope: items.map((_, i) => `--${id}${i}`).join(", ") }}>
      {items.map((s, i) => (
        <Panel key={s.n} s={s} i={i} total={items.length} id={id} label={label} />
      ))}
    </div>
  );
}

export function StackPanels() {
  return <Stack items={STEPS} id="qp" label="Etapa" />;
}

// ── Decisões tranquilas: a mesma animação, com pessoas e momentos reais ──
const MOMENTS = [
  { n: "01", src: "/pessoas/mulher-rir.jpg", srcM: "/pessoas/mulher-sala.jpg", alt: "Mulher a rir, em casa", pos: "58% 50%", t: "Sabe o que vai receber", d: "Antes de decidir, com os números à frente." },
  { n: "02", src: "/pessoas/chaves-mao.jpg", alt: "Chaves de casa na mão", pos: "50% 40%", t: "As chaves no dia combinado", d: "Prazos escritos, do primeiro contacto à escritura." },
  { n: "03", src: "/pessoas/mae-filha-cozinha.jpg", srcM: "/pessoas/casal-sofa.jpg", alt: "Pessoas a rir juntas, em casa", pos: "62% 50%", t: "Uma casa sem surpresas", d: "O estado da casa e as obras, conhecidos à partida." },
];
export function MomentPanels() {
  return <Stack items={MOMENTS} id="qm" label="Decisões tranquilas ·" />;
}

// ── Três portas de entrada: a mesma animação da venda por dentro, com um botão em cada painel ──
const openSimulator = () => window.dispatchEvent(new CustomEvent("open-investment-form", { detail: { view: "sim" } }));
const DOORS = [
  { n: "01", src: "/real/aveiro-azulejos.jpg", alt: "Porta de uma casa com azulejos azuis e brancos em Aveiro", pos: "50% 60%", t: "Quero vender", d: "Começa pelo estudo de mercado. Depois combinamos o valor líquido, por escrito.", cta: "Pedir estudo de mercado", action: openSeller },
  { n: "02", src: "/real/costa-nova.jpg", alt: "Casas às riscas da Costa Nova, em Ílhavo", pos: "42% 50%", t: "Quero comprar", d: "Casas antes dos portais, com relatório e orçamentos. Para quem já tem o crédito simulado.", cta: "Ver oportunidades", href: "/oportunidades" },
  { n: "03", art: ArtContas, t: "Quero fazer contas", d: "Veja quanto lhe fica pela casa, ao euro, comparado com a comissão habitual.", cta: "Abrir o simulador", action: openSimulator },
];
export function DoorPanels() {
  return <Stack items={DOORS} id="qd" label="Por onde começar ·" />;
}

// ── Faça as contas: texto + simulador lado a lado (creme) ──
export function SimSection() {
  return (
    <section id="contas" className="relative z-10 bg-[#F5F0EA] px-5 py-12 md:px-[5vw] md:py-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <motion.div className="md:col-span-5" {...reveal()}>
          <Kicker>Faça as contas</Kicker>
          <h2 className="q3d-title mt-5 font-normal leading-[1.05] tracking-[-0.02em] text-[#221A16]" style={{ fontSize: "clamp(34px, 3.8vw, 60px)" }}>
            Quanto recebe pela sua casa, ao euro.
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">
            Compare com o modelo habitual de comissão. Connosco, se vendermos pelo valor combinado, não paga comissão: a
            nossa remuneração é só o que conseguirmos acima.
          </p>
          <Link href="/ferramentas" className="q-tap mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#221A16]">
            <span className="block h-px w-10 bg-[#221A16]" />
            Todas as ferramentas
          </Link>
        </motion.div>
        <div className="q3d-rise-soft q-round-lg border border-neutral-200 bg-white p-5 md:col-span-6 md:col-start-7 md:p-10">
          <CompactSim />
        </div>
      </div>
    </section>
  );
}

// ── Os defeitos antes da visita (assinatura Qamar): a imagem cresce de cartão até ao ecrã inteiro ──
export function GrowScene() {
  return (
    <section className="q-grow mono-root relative bg-black" style={{ fontFamily: SANS, viewTimelineName: "--grow" }}>
      <div className="q-grow-stick relative h-[100svh] min-h-[600px] overflow-hidden">
        <div className="q-grow-box absolute inset-0 overflow-hidden">
          <img {...rimg("/real/defeito-fissura.jpg")} alt="Parede com uma fissura vertical e o reboco a descascar junto ao chão" className="q-grow-img absolute inset-0 h-full w-full object-cover object-[58%_50%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
        </div>
        <div className="q-grow-text absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] px-5 text-white md:bottom-[12vh] md:px-[6vw]">
          <div className="mb-6 w-full max-w-[340px] rounded-[var(--q-r)] bg-white px-5 py-4 text-[#221A16] shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:absolute md:bottom-[calc(100%+4vh)] md:right-[6vw] md:mb-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-600">Relatório da casa · Exemplo</p>
            <p className="mt-2 text-[15px] font-medium leading-snug">Fissura na parede da sala</p>
            <div className="mt-3 flex items-baseline justify-between border-t border-neutral-200 pt-3 text-[13px]">
              <span className="text-neutral-600">Reparação estimada</span>
              <span className="font-medium tabular-nums">1 600 €</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between text-[13px]">
              <span className="text-neutral-600">Orçamento de obra</span>
              <span className="font-medium">Incluído</span>
            </div>
          </div>
          <Kicker light>Transparência</Kicker>
          <h2 className="mt-4 max-w-3xl font-normal tracking-[-0.02em]" style={{ fontSize: "clamp(29px, 4.6vw, 80px)", lineHeight: 1.04 }}>
            Mostramos os defeitos antes da visita.
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/80 md:text-[17px]">
            Infiltrações, fissuras, obras por legalizar: o que encontrarmos vai por escrito, com a reparação estimada e o orçamento de
            obra, para agir de imediato se for preciso. Tudo é conhecido antes da escritura.
          </p>
          <Link href="/depoimentos" className="q-tap mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-white">
            <span className="block h-px w-10 bg-white" />
            Como trabalhamos
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Fila horizontal ligada ao scroll vertical ──
// Ao fazer scroll para baixo, a secção fica presa ao ecrã e os cartões passam para o lado,
// um a um, sempre centrados (com uma pequena pausa em cada um). Feito pelo browser (CSS).
// Sem suporte: fila que desliza com o dedo, com o cartão centrado.
// mobileOnly: no computador fica uma grelha normal.
export function HRow({ name, n, head, children, mobileOnly = false, className = "", style }) {
  return (
    <section
      className={`q-hrow ${mobileOnly ? "q-hrow--m" : ""} relative ${className}`}
      style={{ viewTimelineName: name, "--n": n, ...style }}
    >
      <div className="q-hrow-stick">
        {head}
        <div className="q-hrow-view">
          <div className={`q-hrow-track q-hrow-track--${n}`} style={{ animationTimeline: name }}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
