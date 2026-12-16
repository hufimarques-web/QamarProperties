"use client";

import { Pin } from "./Pin";
import { VENDIDOS } from "@/lib/vendidos";

import React, { useEffect, useRef, useState } from "react";
import { MonoStatement, MonoGallery as MadeGallery, HomeVip } from "./HomeExtras";
import Link from "next/link";
import { motion, useInView, useSpring, animate, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { CONCELHOS } from "@/lib/locais";
import { TOOLS } from "@/lib/tools";
import { SANS } from "./MonoHero";
import { Presentation } from "./Presentation";
import { Chapter, StackPanels, DoorPanels, SimSection, PhrasesScene, GrowScene, HRow } from "@/components/home/HomeSections";
import { img as rimg } from "@/lib/img";

// Página inicial no computador, ao estilo do template MONO (v0):
// branco, Inter, muito espaço, imagens grandes e transições presas ao scroll.

const EASE = [0.16, 1, 0.3, 1];
const INK = "#221A16";

const openSeller = () => window.dispatchEvent(new Event("open-investment-form"));
const openSim = () => window.dispatchEvent(new CustomEvent("open-investment-form", { detail: { view: "sim" } }));

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease: EASE, delay },
});

function Eyebrow({ children, light }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.28em] ${light ? "text-white/70" : "text-neutral-600"}`}>
      {children}
    </p>
  );
}

// ── 2. O que entregamos + grelha de fotos reais (bento) ──
// Fotografias reais de casas em Portugal: cozinhas e salas primeiro.
const TILES = [
  { src: "/casas/cozinha.jpg", alt: "Cozinha moderna com bancada em madeira e luz natural", cls: "col-span-2 row-span-2" },
  { src: "/casas/sala.jpg", alt: "Sala ampla e luminosa com lareira", cls: "row-span-2" },
  { src: "/casas/quarto.jpg", alt: "Quarto com luz natural", cls: "" },
  { src: "/casas/casa-de-banho.jpg", alt: "Casa de banho com banheira de pousar", cls: "" },
  { src: "/casas/pormenor.jpg", alt: "Pormenor de cozinha", cls: "col-span-2" },
  { src: "/casas/acabamentos.jpg", alt: "Acabamentos interiores", cls: "col-span-2" },
];

// o que cada casa leva, além de fotografias
const DELIVERABLES = [
  { t: "Relatório da casa", d: "Fiscalização feita por nós: o que a casa tem, o que não tem e os problemas que pode vir a ter." },
  { t: "Orçamentos de obra", d: "Custo real de cada reparação, pronto a apresentar se for preciso agir de imediato." },
  { t: "Dossier completo", d: "Documentos, certidões, licenças, condomínio e pagamentos, organizados num só sítio." },
  { t: "Estudo de mercado", d: "Vendas reais da zona, não anúncios. Antes de combinarmos o seu valor." },
  { t: "Fotografia e plantas", d: "A casa apresentada como deve ser, com as medidas certas." },
  { t: "Compradores já qualificados", d: "Base de compradores com crédito simulado e visitas acompanhadas." },
];

export function MonoGallery() {
  return (
    <section className="relative z-10 bg-[#F5F0EA] pb-20 md:pb-32">
      {/* telemóvel: o título fica e os pontos passam para o lado com o scroll; computador: grelha */}
      <HRow
        name="--deliv"
        n={DELIVERABLES.length}
        mobileOnly
        style={{ "--k": "38svh" }}
        head={
          <div className="mx-auto w-full max-w-[1400px] px-4 pb-6 pt-6 md:px-[5vw] md:pb-0 md:pt-32">
            <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-6">
                <Eyebrow>Valorizar</Eyebrow>
                <h2 className="q3d-title mt-4 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(36px, 4.4vw, 72px)", color: INK }}>
                  Mais do que
                  <br />
                  fotografias.
                </h2>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <p className="q-hrow-lead text-[15px] leading-relaxed text-neutral-600 md:text-[17px]">
                  Para além da fotografia e das plantas, cada casa leva o relatório do seu estado e os orçamentos de obra. O comprador
                  decide com toda a informação, e a venda avança com mais segurança e rapidez. Tudo por nossa conta.
                </p>
                <Link href="/oportunidade" className="mt-6 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#221A16] md:mt-8">
                  <span className="block h-px w-10 bg-[#221A16]" />
                  Ver o dossier da casa
                </Link>
              </div>
            </div>
          </div>
        }
      >
        {DELIVERABLES.map((d, i) => (
          <div
            key={d.t}
            className="q-hrow-item flex min-h-[180px] flex-col rounded-[var(--q-r)] border border-neutral-300/70 bg-white p-6 md:rounded-none md:min-h-0 md:flex-row md:gap-4 md:border-0 md:border-b md:border-neutral-200 md:bg-transparent md:px-0 md:py-6 md:pr-8"
          >
            <span className="text-[12px] font-medium tabular-nums text-neutral-600 md:mt-[3px]">{String(i + 1).padStart(2, "0")}</span>
            <div className="mt-4 md:mt-0">
              <p className="text-[19px] font-medium tracking-[-0.01em] text-[#221A16] md:text-[17px]">{d.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600 md:mt-1.5 md:text-[14px]">{d.d}</p>
            </div>
          </div>
        ))}
      </HRow>

      <div className="mx-auto max-w-[1400px] px-4 md:px-[5vw]">
        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 md:mt-16 md:auto-rows-[clamp(200px,19vw,290px)] md:grid-cols-4 md:gap-4">
          {TILES.map((t, i) => (
            <figure key={t.src} className={`q3d-rise group relative overflow-hidden rounded-[2px] bg-[#E8DFD6] ${t.cls}`}>
              <img
                {...rimg(t.src)}
                alt={t.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const MOMENTS = [
  { src: "/pessoas/mulher-rir.jpg", alt: "Mulher a rir à mesa, em casa", t: "Sabe o que vai receber.", d: "Antes de decidir, com os números à frente." },
  { src: "/pessoas/chaves-mao.jpg", alt: "Chaves de casa na mão", t: "As chaves no dia combinado.", d: "Prazos escritos, do primeiro contacto à escritura." },
  { src: "/pessoas/mae-filha-cozinha.jpg", alt: "Mãe e filha a cozinhar juntas", t: "Uma casa sem surpresas.", d: "O estado da casa e as obras, conhecidos à partida." },
];

export function MonoPeople() {
  // três cartões que abrem em leque 3D ao chegar (os de fora rodam para dentro), o do meio mais abaixo
  return (
    <section className="bg-leite md:px-[5vw] md:py-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto w-full max-w-[1400px]">
        <Pin
          className="q3d-fan md:mt-12 md:grid md:grid-cols-3 md:gap-8 lg:gap-10"
          head={
            <div className="q3d-lift flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow>Para quem vende e para quem compra</Eyebrow>
            <h2 className="mt-4 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(36px, 4.4vw, 72px)", color: INK }}>
              Decisões tranquilas.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-neutral-600 md:text-[16px]">
            Vender ou comprar casa é uma das decisões mais importantes de uma família. Tratamos dela com tempo, rigor e tudo por escrito.
          </p>
        </div>
          }
        >
          {MOMENTS.map((m, i) => (
            <figure key={m.src} className="max-md:flex max-md:flex-col">
              <div className="q-round-lg bg-[#E8DFD6] max-md:min-h-0 max-md:flex-1 shadow-[0_30px_70px_-40px_rgba(34,26,22,0.5)]">
                <img
                  {...rimg(m.src, "(min-width: 768px) 32vw, 92vw")}
                  alt={m.alt}
                  loading="lazy"
                  className="q3d-media-img h-full w-full object-cover md:aspect-[4/5] md:h-auto"
                />
              </div>
              <figcaption className="mt-5 flex gap-4">
                <span className="pt-1 text-[12px] tabular-nums text-[#855A42]">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[19px] font-medium tracking-[-0.015em] text-[#221A16] md:text-[21px]">{m.t}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-neutral-600">{m.d}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Pin>
      </div>
    </section>
  );
}

// ── 7. Frase grande sobre imagem ──
// Escreve o texto letra a letra quando entra no ecrã, com um cursor a piscar.
// O resto do texto fica invisível no lugar, para a página não saltar enquanto escreve.
function Typewriter({ text, speed = 24, onDone, className = "", style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);
  const done = n >= text.length;
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    let raf;
    const start = performance.now() + 250;
    const tick = (now) => {
      const k = Math.max(0, Math.min(text.length, Math.floor((now - start) / speed)));
      setN(k);
      if (k < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, speed]);
  useEffect(() => {
    if (done && onDone) onDone();
  }, [done, onDone]);
  return (
    <p ref={ref} className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span
        aria-hidden="true"
        className={`mx-[0.04em] inline-block w-[0.06em] translate-y-[0.12em] bg-current align-baseline ${done ? "animate-[caretBlink_1s_steps(1)_infinite]" : ""}`}
        style={{ height: "1em" }}
      />
      <span aria-hidden="true" className="invisible">
        {text.slice(n)}
      </span>
    </p>
  );
}

const QUOTE =
  "Combinamos consigo um valor líquido. Só ganhamos se vendermos a casa acima dele.";

// o que fica com o vendedor se não vendermos: aparece depois da frase
const KEEP = [
  "Estudo de mercado",
  "Relatório do estado da casa",
  "Orçamentos de obra",
  "Dossier com documentos e certidões",
  "Fotografias profissionais e plantas",
  "Relatório de visitas e propostas",
];

export function MonoQuote() {
  const ref = useRef(null);
  const [typed, setTyped] = useState(false);
  const imgIn = useInView(ref, { once: true, amount: 0.15 });
  return (
    <section ref={ref} data-hide-cta className="silk-dark flex min-h-[100svh] items-center overflow-hidden py-24 pb-[calc(6rem+env(safe-area-inset-bottom))] md:min-h-[100vh] md:pb-24" style={{ fontFamily: SANS }}>
      <motion.img
        {...rimg("/real/aveiro-canal-dourado.jpg")}
        alt="Canal de Aveiro com luz dourada"
        className="will-change-transform [backface-visibility:hidden] absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08 }}
        animate={imgIn ? { scale: 1 } : {}}
        transition={{ duration: 2.4, ease: EASE }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 w-full px-5 text-white md:px-[5vw]">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-5 text-[15px] font-medium text-[#E4BA9E] md:text-[18px]">A Qamar numa frase</p>
        <Typewriter
          text={QUOTE}
          onDone={() => setTyped(true)}
          className="font-normal tracking-[-0.02em]"
          style={{ fontSize: "clamp(28px, 3.6vw, 60px)", lineHeight: 1.18, maxWidth: "22ch" }}
        />
        <motion.p className="mt-8 text-[15px] text-white/80 md:mt-10" initial={{ opacity: 0 }} animate={{ opacity: typed ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }}>
          E, mesmo que não venda, fica com tudo isto:
        </motion.p>
        <motion.ul
          className="mt-4 flex max-w-3xl flex-wrap gap-2"
          initial={{ opacity: 0, y: 16 }}
          animate={typed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {KEEP.map((k) => (
            <li key={k} className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[13px] text-white/90 backdrop-blur-sm">
              {k}
            </li>
          ))}
        </motion.ul>
        <motion.div
          className={`mt-8 flex flex-col items-start gap-3 md:mt-10 md:flex-row md:gap-4 ${typed ? "" : "pointer-events-none"}`}
          initial={{ opacity: 0, y: 20 }}
          animate={typed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <button type="button" onClick={openSeller} className="btn-lux btn-lux--solid-light">
            Pedir estudo de mercado
          </button>
          <button type="button" onClick={openSim} className="btn-lux btn-lux--ghost-light">
            Fazer as contas
          </button>
        </motion.div>
      </div>
      </div>
    </section>
  );
}

// ── 7c. Onde trabalhamos: ligações internas para as zonas e as ferramentas (SEO) ──
export function MonoLinks() {
  const cols = [
    { t: "Vender casa em", base: "/vender-casa", all: "Todas as zonas", items: CONCELHOS },
    { t: "Comprar casa em", base: "/comprar-casa", all: "Todas as zonas", items: CONCELHOS },
  ];
  // telemóvel: uma lista só, com um seletor Vender / Comprar (a mesma lista aparecia duas vezes)
  const [mode, setMode] = useState(0);
  return (
    <section className="relative z-10 bg-leite px-5 pb-6 pt-12 md:px-[5vw] md:pb-10 md:pt-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10" {...fadeUp()}>
          <div className="md:col-span-6">
            <Eyebrow>Onde trabalhamos</Eyebrow>
            <h2 className="q3d-title mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(36px, 3.8vw, 60px)", color: INK }}>
              Toda a Região de Aveiro.
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-neutral-600 md:col-span-5 md:col-start-8 md:self-end">
            Do centro de Aveiro às praias de Ílhavo e Vagos, da Bairrada a Ovar. Escolha a zona, ou use as ferramentas para fazer as
            contas antes de decidir.
          </p>
        </motion.div>
        <div role="tablist" aria-label="Vender ou comprar" className="relative mt-8 grid grid-cols-2 rounded-full border border-[#E2D6CA] bg-white/60 p-1 md:hidden">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#221A16] transition-transform duration-500 [transition-timing-function:cubic-bezier(.16,1,.3,1)]"
            style={{ transform: `translateX(${mode * 100}%)` }}
          />
          {["Vender casa", "Comprar casa"].map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={mode === i}
              onClick={() => setMode(i)}
              className={`relative z-10 h-11 rounded-full text-[13px] font-medium transition-colors duration-300 ${mode === i ? "text-[#F5F0EA]" : "text-[#4E3D33]"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-3">
          {cols.map((c, ci) => (
            <div key={c.t} className={ci === mode ? "" : "hidden md:block"}>
              <p className="hidden text-[13px] font-medium text-[#221A16] md:block">{c.t}</p>
              <ul className="q3d-lift mt-4 flex flex-wrap gap-2">
                {c.items.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`${c.base}/${l.slug}`}
                      className="flex min-h-[44px] items-center rounded-full border border-[#E2D6CA] bg-white/60 px-4 text-[14px] text-[#4E3D33] transition-colors duration-300 hover:border-[#221A16] hover:bg-[#221A16] hover:text-[#F5F0EA]"
                    >
                      {l.nome}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={c.base}
                    className="flex min-h-[44px] items-center rounded-full bg-[#221A16] px-4 text-[14px] font-medium text-[#F5F0EA] transition-colors hover:bg-[#4E3D33]"
                  >
                    {c.all} →
                  </Link>
                </li>
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[13px] font-medium text-[#221A16]">Ferramentas grátis</p>
            <ul className="q-round-lg mt-4 border border-[#E2D6CA] bg-white/60">
              {TOOLS.map((t, i) => (
                <li key={t.slug} className={`q3d-rise-soft ${i ? "border-t border-[#EDE4DA]" : ""}`}>
                  <Link
                    href={`/ferramentas/${t.slug}`}
                    className="flex min-h-[48px] items-center justify-between gap-3 px-5 text-[14px] text-[#4E3D33] transition-colors hover:text-[#221A16]"
                  >
                    {t.nome}
                    <span aria-hidden="true" className="text-[#93664C]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 8. Perguntas ──
export function MonoFaq() {
  const [open, setOpen] = useState(0);
  const list = faqs.slice(0, 6);
  return (
    <section className="bg-leite px-5 py-12 md:px-[5vw] md:py-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 md:grid-cols-12">
        <motion.div className="md:col-span-4" {...fadeUp()}>
          <Eyebrow>Perguntas</Eyebrow>
          <h2 className="q3d-title mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.4vw, 72px)", color: INK }}>
            Respostas
            <br />
            claras.
          </h2>
          <Link href="/perguntas-frequentes" className="btn-lux btn-lux--link mt-8 text-[#221A16]">
            Todas as perguntas
          </Link>
        </motion.div>
        <div className="flex flex-col gap-3 md:col-span-7 md:col-start-6">
          {list.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`q3d-rise-soft rounded-[var(--q-r)] border ${i >= 4 ? "hidden md:block" : ""} transition-colors duration-300 ${isOpen ? "border-[#D9CBBE] bg-white" : "border-[#E8DFD6] bg-white/50"}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex min-h-[64px] w-full items-center justify-between gap-6 px-5 py-4 text-left md:px-7 md:py-6"
                >
                  <span className="text-[16px] font-medium md:text-[18px] tracking-[-0.01em] text-[#221A16]">{f.q}</span>
                  <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-full border text-[20px] font-light transition-[transform,background-color,border-color,color] duration-200 ${isOpen ? "rotate-45 border-[#221A16] bg-[#221A16] text-[#F5F0EA]" : "border-[#D9CBBE] text-[#4E3D33]"}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-5 pb-6 text-[15px] leading-relaxed text-neutral-600 md:px-7 md:pb-7 md:text-[16px]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 9. Rodapé branco (com toda a informação legal obrigatória em Portugal) ──
const openCookies = () => window.dispatchEvent(new Event("open-cookie-preferences"));
const FOOT = [
  {
    t: "Explorar",
    l: [
      { label: "Vender a minha casa", onClick: openSeller },
      { label: "Fazer as contas", onClick: openSim },
      { label: "Comprar casa", href: "/oportunidades" },
      { label: "Vender casa por zona", href: "/vender-casa" },
      { label: "Comprar casa por zona", href: "/comprar-casa" },
      { label: "Ferramentas", href: "/ferramentas" },
      { label: "Simulador de crédito", href: "/ferramentas/simulador-credito-habitacao" },
      { label: "Guias", href: "/guias" },
      { label: "Perguntas frequentes", href: "/perguntas-frequentes" },
    ],
  },
  {
    t: "Empresa",
    l: [
      { label: "Equipa", href: "/equipe" },
      { label: "Transparência", href: "/depoimentos" },
      { label: "O dossier da casa", href: "/oportunidade" },
      { label: "Domaine XXV · Oliveirinha", href: "/projetos/domaine-xxv-oliveirinha" },
      { label: "Grupo Freitas Renovações", href: "https://grupofreitasrenovacoes.pt", external: true },
    ],
  },
  {
    t: "Contactos",
    l: [
      { label: SITE.email, href: `mailto:${SITE.email}` },
      { label: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
      { label: "WhatsApp", href: `https://wa.me/${SITE.phone.replace(/\D/g, "")}`, external: true },
      { label: SITE.addressDisplay },
    ],
  },
  {
    t: "Legal",
    l: [
      { label: "Informação legal", href: "/informacao-legal" },
      { label: "Política de privacidade", href: "/politica-de-privacidade" },
      { label: "Política de cookies", href: "/politica-de-cookies" },
      { label: "Preferências de cookies", onClick: openCookies },
      { label: "Resolução de litígios", href: "/resolucao-de-litigios" },
      { label: "Livro de Reclamações", href: "https://www.livroreclamacoes.pt", external: true },
    ],
  },
];

export function MonoFooter() {
  return (
    <footer data-hide-cta className="overflow-x-clip bg-leite px-5 pb-10 pt-12 md:px-[5vw] md:pt-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px] border-t border-neutral-200 pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <img src="/logo/qamar-logo-dark.webp" alt="Qamar Properties" width={912} height={144} loading="lazy" className="h-10 w-auto md:h-11" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-neutral-600">
              Gestores patrimoniais e parceiros imobiliários na Região de Aveiro. Combinamos quanto recebe: estudo de mercado,
              relatório da casa e orçamentos de obra incluídos, sem comissão a somar.
            </p>
          </div>
          {FOOT.map((c) => (
            <div key={c.t} className="q3d-rise-soft col-span-1 md:col-span-2">
              <p className="text-[13px] font-medium text-[#221A16]">{c.t}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map((l) => (
                  <li key={l.label} className="break-words text-[14px] text-neutral-600">
                    {l.onClick ? (
                      <button type="button" onClick={l.onClick} className="text-left transition-colors hover:text-[#221A16]">
                        {l.label}
                      </button>
                    ) : l.href ? (
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="transition-colors hover:text-[#221A16]"
                      >
                        {l.label}
                      </a>
                    ) : (
                      l.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav aria-label="Zonas" className="mt-14 border-t border-neutral-200 pt-6 text-[12px] leading-relaxed text-neutral-600 md:mt-20">
          <span className="font-medium text-[#221A16]">Vender e comprar casa em: </span>
          {CONCELHOS.map((l, i) => (
            <React.Fragment key={l.slug}>
              {i > 0 && " · "}
              <Link href={`/vender-casa/${l.slug}`} className="transition-colors hover:text-[#221A16]">
                {l.nome}
              </Link>
            </React.Fragment>
          ))}
        </nav>
        <p
          aria-hidden="true"
          // ocupa a largura toda do ecrã (sai do contentor de 1400px), para ficar sempre ao centro
          className="q3d-rise-soft pointer-events-none mt-8 select-none whitespace-nowrap text-center font-light leading-[0.8] text-[#221A16]"
          style={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "24vw", letterSpacing: "0.01em", textIndent: "0.01em", marginInline: "calc(50% - 50vw)" }}
        >
          QAMAR
        </p>
        <div className="mt-6 flex flex-col items-start gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-600 md:flex-row md:items-center md:gap-6">
          <p>© {new Date().getFullYear()} Qamar Properties · {SITE.addressDisplay}</p>
          <span aria-hidden="true" className="hidden text-neutral-300 md:inline">·</span>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="q-tap transition-colors hover:text-[#221A16]">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── Página inicial (computador e telemóvel): estrutura ao estilo Emaar, scroll sempre nativo ──
// ── 0. Quem somos e o que fazemos, em quatro respostas (logo a seguir ao topo) ──
const ABOUT = [
  { q: "Quem somos", a: "André Queirós e Hugo Marques, parceiros imobiliários em Aveiro. É connosco que fala, do primeiro dia à escritura." },
  { q: "O que fazemos", a: "Estudamos o mercado, preparamos e fotografamos a casa, trazemos compradores com crédito simulado e tratamos dos documentos." },
  { q: "Quanto recebe", a: "O valor líquido que combinarmos depois de ver o estudo de mercado. Fica por escrito antes de começarmos." },
  { q: "Como ganhamos", a: "Só com o que conseguirmos acima desse valor. Se vendermos exatamente por ele, ganhamos zero." },
];
export function MonoAbout() {
  return (
    <section id="o-que-fazemos" className="bg-[#F5F0EA] px-5 pb-12 pt-12 md:px-[5vw] md:py-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-9 md:grid-cols-12 md:gap-10">
        <motion.div className="md:col-span-6" {...fadeUp()}>
          <h2 className="font-medium leading-[1.04] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(34px, 4.6vw, 76px)" }}>
            Vendemos a sua casa, <span className="text-[#93664C]">sem comissão a somar.</span>
          </h2>
          <div className="mt-8 hidden gap-3 md:flex">
            <button type="button" onClick={openSeller} className="btn-lux btn-lux--rose">Pedir estudo de mercado</button>
          </div>
        </motion.div>
        <dl className="md:col-span-5 md:col-start-8">
          {ABOUT.map((r, i) => (
            <motion.div key={r.q} className={`py-5 md:py-6 ${i ? "border-t border-[#DCCFC2]" : "pt-0 md:pt-2"}`} {...fadeUp(i * 0.06)}>
              <dt className="text-[19px] font-medium tracking-[-0.015em] text-[#221A16] md:text-[22px]">{r.q}</dt>
              <dd className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-[#4E3D33] md:text-[16px]">{r.a}</dd>
            </motion.div>
          ))}
        </dl>
        <button type="button" onClick={openSeller} className="btn-lux btn-lux--rose btn-lux--block-mobile md:hidden">Pedir estudo de mercado</button>
      </div>
    </section>
  );
}

// ── Resultados: só vendas reais (lib/vendidos.js). Sem vendas registadas, a secção não aparece. ──
const nfStat = new Intl.NumberFormat("pt-PT", { useGrouping: "always" });
export function MonoResults() {
  if (!VENDIDOS.length) return null;
  const eur = (n) => `${nfStat.format(n)}\u00a0€`;
  return (
    <section className="bg-leite md:px-[5vw] md:py-28" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <Pin
          className="md:mt-14 md:grid md:grid-cols-3 md:gap-6"
          head={
            <h2 className="font-medium leading-[1] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(34px, 4.4vw, 72px)" }}>
              O que já vendemos.
            </h2>
          }
        >
          {VENDIDOS.slice(0, 6).map((v) => (
            <article key={`${v.zona}-${v.data}-${v.vendido}`} className="rounded-[24px] border border-[#E8DFD6] bg-white/75 p-3 pb-5">
              {v.foto && <img {...rimg(v.foto, "(min-width: 768px) 32vw, 80vw")} alt={`${v.tipo} em ${v.zona}`} loading="lazy" className="h-[30svh] w-full rounded-[18px] object-cover md:aspect-[4/3] md:h-auto" />}
              <h3 className="mt-4 px-2 text-[20px] font-medium text-[#221A16]">{v.tipo}, {v.zona}</h3>
              <dl className="mt-3 space-y-2 px-2 text-[15px] text-[#4E3D33]">
                {[["O dono pediu", eur(v.pedido)], ["Vendemos por", eur(v.vendido)], ["Demorou", `${v.dias} dias`]].map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-4"><dt>{k}</dt><dd className="font-medium tabular-nums text-[#221A16]">{val}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </Pin>
      </div>
    </section>
  );
}

export function MonoHome({ video = null }) {
  return (
    <main id="conteudo" className="mono-root" style={{ fontFamily: SANS }}>
      <MonoAbout />
      <Presentation video={video} />
      <MonoStatement />
      <MonoResults />
            <MadeGallery />
      <Chapter
        id="processo"
        kicker="Por dentro da venda"
        title="Da primeira visita à escritura."
        text="Cinco etapas, cada uma com o seu responsável e tudo por escrito. Mais de 3 propostas em 30 dias, e fica com todo o material que produzimos."
      />
      <StackPanels />
      <SimSection />
      <GrowScene />
      <HomeVip />
      <MonoPeople />
      <DoorPanels />
      <MonoLinks />
      <MonoFaq />
      <MonoQuote />
      <MonoFooter />
    </main>
  );
}
