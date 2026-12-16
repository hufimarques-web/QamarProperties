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
import { Chapter, StackPanels, SimSection, PhrasesScene, GrowScene, HRow } from "@/components/home/HomeSections";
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
  { t: "Estudo de mercado", d: "Vendas reais da zona, não anúncios. Antes de nos dizer o seu valor." },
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

// ── 5. Três cartões (como "Compact / Standard / Premium") ──
const CARDS = [
  { n: "01", title: "Vender", text: "Diga quanto quer receber. Fixamos o valor líquido antes de começar, sem comissão a somar.", meta: "0 € de comissão", cta: "Dizer o meu valor", action: openSeller },
  { n: "02", title: "Comprar", text: "Casas antes dos portais, para quem já tem o crédito simulado. Entre na base de compradores.", meta: "Base de compradores", cta: "Ver oportunidades", href: "/oportunidades" },
  { n: "03", title: "Fazer as contas", text: "Quanto recebe pela sua casa, ao euro, comparado com o modelo habitual de comissão.", meta: "Simulador", cta: "Simular agora", action: openSim },
];

// Três cartões lado a lado (empilhados no telemóvel): sem faixa a deslizar, tudo à vista
export function MonoCards() {
  return (
    <section className="silk-dark text-[#F5F0EA] md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <Pin
          light className="md:mt-16 md:grid md:grid-cols-3 md:gap-5"
          head={
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow light>Por onde começar</Eyebrow>
            <h2 className="q3d-title mt-4 font-medium leading-[1] tracking-[-0.035em] text-white" style={{ fontSize: "clamp(36px, 4.4vw, 72px)" }}>
              Três portas de <em className="not-italic">entrada.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#C9B9AA] md:text-[16px]">
            Quem vende, quem compra e quem ainda está a fazer contas. Escolha a sua.
          </p>
        </div>
          }
        >
          {CARDS.map((c, i) => {
            const inner = (
              <>
                <div className="flex items-start justify-between">
                  <span className="text-[13px] font-medium tabular-nums tracking-[0.2em] text-[#D2A98A]">{c.n}</span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A89482]">{c.meta}</span>
                </div>
                <h3 className="mt-8 font-medium leading-[1.02] tracking-[-0.025em] text-white md:mt-20" style={{ fontSize: "clamp(30px, 2.6vw, 44px)" }}>
                  {c.title}
                </h3>
                <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#F5F0EA]/75">{c.text}</p>
                <span className="mt-10 flex items-center justify-between border-t border-[#A89482]/30 pt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors duration-500 group-hover:text-[#D2A98A]">
                  {c.cta}
                  <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full border border-[#A89482]/50 text-[15px] transition-all duration-500 group-hover:border-[#D2A98A] group-hover:bg-[#D2A98A] group-hover:text-[#221A16]">
                    →
                  </span>
                </span>
              </>
            );
            const cls =
              "group flex h-full w-full flex-col rounded-[18px] border border-[#A89482]/15 bg-[#4E3D33] p-6 text-left transition-[transform,border-color,background-color] duration-500 ease-out hover:-translate-y-1 hover:border-[#D2A98A]/60 hover:bg-[#56443A] md:p-8";
            return (
              <div key={c.title} className="q3d-lift">
                {c.href ? (
                  <Link href={c.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <button type="button" onClick={c.action} className={cls}>
                    {inner}
                  </button>
                )}
              </div>
            );
          })}
        </Pin>
      </div>
    </section>
  );
}

// ── 5a. Quem somos: os fundadores ──
// Fotografias e vídeos de apresentação ainda por chegar: quando chegarem, basta pôr o
// caminho em `img` (ex.: "/equipa/andre.jpg") e em `video` (ex.: "/video/andre.mp4").
// Até lá fica o monograma sobre o gradiente silk (nunca uma fotografia de outra pessoa).
const FOUNDERS = [
  {
    initials: "AQ",
    name: "André Barbosa Queirós",
    role: "Fundador · Finanças e processos",
    text: "Contratos, documentação, crédito e escritura. Garante que cada número e cada papel estão certos.",
    img: null,
    video: null,
  },
  {
    initials: "HM",
    name: "Hugo Marques",
    role: "Fundador · Compradores e visitas",
    text: "Base de compradores, visitas acompanhadas, propostas e negociação até ao CPCV.",
    img: null,
    video: null,
  },
];

function FounderMedia({ f }) {
  const [play, setPlay] = useState(false);
  if (f.video && play) {
    return <video src={f.video} poster={f.img || undefined} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />;
  }
  return (
    <>
      {f.img ? (
        <img {...rimg(f.img, "(min-width: 768px) 40vw, 92vw")} alt={f.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
      ) : (
        <div className="silk-dark absolute inset-0 flex items-center justify-center">
          <span className="select-none font-light text-[#E4BA9E]/80" style={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "clamp(88px, 12vw, 170px)", letterSpacing: "0.02em" }}>
            {f.initials}
          </span>
          <span className="absolute bottom-5 left-5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#A89482]">Fotografia em breve</span>
        </div>
      )}
      {f.video && (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="absolute bottom-5 right-5 flex items-center gap-3 rounded-full bg-[#D2A98A] py-2.5 pl-3 pr-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#221A16] transition-colors hover:bg-[#E4BA9E]"
        >
          <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full bg-[#221A16] text-[10px] text-[#F5F0EA]">▶</span>
          Ver apresentação
        </button>
      )}
    </>
  );
}

export function MonoFounders() {
  return (
    <section id="quem-somos" className="silk-light md:scroll-mt-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <Pin
          foot={
            <Link href="/equipe" className="mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#221A16]">
          <span className="block h-px w-10 bg-[#221A16]" />
          Conhecer a equipa toda
        </Link>
          }
          className="md:mt-16 md:grid md:grid-cols-2 md:gap-6"
          head={
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow>Quem somos</Eyebrow>
            <h2 className="q3d-title mt-4 font-medium leading-[1] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(36px, 4.4vw, 72px)" }}>
              Os <em className="not-italic">fundadores.</em>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#4E3D33] md:text-[16px]">
            É connosco que fala. Cada venda passa pelas nossas mãos, do estudo de mercado à escritura.
          </p>
        </div>
          }
        >
          {FOUNDERS.map((f, i) => (
            <article key={f.name} className="group">
              <div className="q3d-media relative h-[30svh] overflow-hidden rounded-[var(--q-r-lg)] shadow-[0_30px_60px_-30px_rgba(78,61,51,0.45)] md:aspect-[5/6] md:h-auto">
                <FounderMedia f={f} />
              </div>
              <div className="mt-5 flex flex-col gap-1">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#93664C]">{f.role}</p>
                <h3 className="text-[24px] font-medium tracking-[-0.015em] text-[#221A16] md:text-[28px]">{f.name}</h3>
                <p className="mt-1 max-w-[46ch] text-[15px] leading-relaxed text-[#4E3D33]">{f.text}</p>
              </div>
            </article>
          ))}
        </Pin>
      </div>
    </section>
  );
}

// ── 5b. Pessoas: fotografias reais, momentos simples (estilo editorial) ──
const MOMENTS = [
  { src: "/pessoas/mulher-rir.jpg", alt: "Mulher a rir à mesa, em casa", t: "Sabe o que vai receber.", d: "Antes de decidir, com os números à frente." },
  { src: "/pessoas/chaves-mao.jpg", alt: "Chaves de casa na mão", t: "As chaves no dia combinado.", d: "Prazos escritos, do primeiro contacto à escritura." },
  { src: "/pessoas/mae-filha-cozinha.jpg", alt: "Mãe e filha a cozinhar juntas", t: "Uma casa sem surpresas.", d: "O estado da casa e as obras, conhecidos à partida." },
];

export function MonoPeople() {
  // três cartões que abrem em leque 3D ao chegar (os de fora rodam para dentro), o do meio mais abaixo
  return (
    <section className="bg-leite md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto w-full max-w-[1400px]">
        <Pin
          className="q3d-fan md:mt-20 md:grid md:grid-cols-3 md:gap-8 lg:gap-10"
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
            <figure key={m.src} className={i === 1 ? "md:mt-24" : ""}>
              <div className="q-round-lg bg-[#E8DFD6] shadow-[0_30px_70px_-40px_rgba(34,26,22,0.5)]">
                <img
                  {...rimg(m.src, "(min-width: 768px) 32vw, 92vw")}
                  alt={m.alt}
                  loading="lazy"
                  className="q3d-media-img h-[38svh] w-full object-cover md:aspect-[4/5] md:h-auto"
                />
              </div>
              <figcaption className="mt-5 flex gap-4">
                <span className="pt-1 text-[12px] tabular-nums text-[#93664C]">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[19px] font-medium tracking-[-0.015em] text-[#221A16] md:text-[21px]">{m.t}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-neutral-500">{m.d}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Pin>
      </div>
    </section>
  );
}

// ── 6. Imagem + números (como "Surface area / Energy use…") ──
// Cada número conta até ao valor quando entra no ecrã (um a seguir ao outro).
// "parts": os números a animar (de "from" até "to"); "fmt" monta o texto.
// A comissão faz o contrário: desce dos 12 300 € do modelo habitual até 0 €
// (5% de 200 000 € = 10 000 €, mais 23% de IVA = 12 300 €).
const nfStat = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 });
const STATS = [
  { k: "Propostas em 30 dias", parts: [{ from: 0, to: 3 }], fmt: ([a]) => `+ de ${a}`, note: "Compradores com crédito já simulado" },
  { k: "Comissão a somar", parts: [{ from: 12300, to: 0 }], fmt: ([a]) => `${nfStat.format(a)} €`, note: "Modelo habitual de 5% + IVA a 23%, numa casa de 200\u00a0000\u00a0€: 12\u00a0300\u00a0€" },
  { k: "Acompanhamento", parts: [{ from: 0, to: 3 }], fmt: ([a]) => `${a} ${a === 1 ? "mês" : "meses"}`, note: "A partir da escritura" },
];

function StatValue({ stat, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const final = stat.fmt(stat.parts.map((p) => p.to));
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!inView) {
      el.textContent = stat.fmt(stat.parts.map((p) => p.from));
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = final;
      return;
    }
    const controls = animate(0, 1, {
      duration: 1.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (t) => {
        el.textContent = stat.fmt(stat.parts.map((p) => Math.round(p.from + (p.to - p.from) * t)));
      },
    });
    return () => controls.stop();
  }, [inView, delay, stat, final]);
  // o texto final fica no HTML (SEO e leitores de ecrã); a animação só o substitui no ecrã
  return (
    <span ref={ref} aria-label={final} className="tabular-nums">
      {final}
    </span>
  );
}

export function MonoStats() {
  const ref = useRef(null);
  const rowRef = useRef(null);
  const rowInView = useInView(rowRef, { once: true, amount: 0.6 });
  return (
    <section ref={ref} className="bg-[#F5F0EA] md:px-[5vw] md:py-28" style={{ fontFamily: SANS }}>
      <div ref={rowRef} className="mx-auto max-w-[1400px]">
      <Pin
          className="q3d-fan md:mt-16 md:grid md:grid-cols-3 md:gap-6"
          head={
            <motion.div className="max-w-2xl" {...fadeUp()}>
        <Eyebrow>O que lhe prometemos</Eyebrow>
        <h2 className="q3d-title mt-5 font-medium leading-[1.05] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(34px, 3.8vw, 60px)" }}>
          Três números, por escrito.
        </h2>
        <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-neutral-600">
          Prazo, remuneração e acompanhamento definidos à partida. Sem surpresas para quem vende nem para quem compra.
        </p>
      </motion.div>
          }
        >
        {STATS.map((s, i) => (
          <div
            key={s.k}
            className="q-round-lg relative border border-[#E8DFD6] bg-white/70 px-6 py-9 shadow-[0_24px_60px_-40px_rgba(34,26,22,0.45)] backdrop-blur md:px-[3vw] md:py-10"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">{s.k}</p>
            <p className="mt-4 font-normal tracking-[-0.03em] text-[#221A16]" style={{ fontSize: "clamp(36px, 3.6vw, 60px)", lineHeight: 1 }}>
              <StatValue stat={s} delay={0.15 + i * 0.18} />
            </p>
            {/* linha que se desenha por baixo do número */}
            <motion.span
              aria-hidden="true"
              className="mt-5 block h-px w-12 origin-left bg-[#221A16]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: rowInView ? 1 : 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 + i * 0.18 }}
            />
            {s.note && (
              <motion.p
                className="mt-3 max-w-[30ch] text-[13px] leading-snug text-neutral-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: rowInView ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 1.6 + i * 0.18 }}
              >
                {s.note}
              </motion.p>
            )}
          </div>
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
  "Diz-nos quanto quer receber. Nós vendemos a casa. Só ganhamos se vendermos acima desse valor.";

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
    <section className="bg-leite px-5 py-16 md:px-[5vw] md:py-28" style={{ fontFamily: SANS }}>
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
    <section className="bg-leite px-5 py-16 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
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
                  <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-full border text-[20px] font-light transition-all duration-300 ${isOpen ? "rotate-45 border-[#221A16] bg-[#221A16] text-[#F5F0EA]" : "border-[#D9CBBE] text-[#4E3D33]"}`}>+</span>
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
    <footer data-hide-cta className="overflow-x-clip bg-leite px-4 pb-10 pt-16 md:px-[5vw] md:pt-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px] border-t border-neutral-200 pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <img src="/logo/qamar-logo-dark.webp" alt="Qamar Properties" width={912} height={144} loading="lazy" className="h-10 w-auto md:h-11" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-neutral-500">
              Gestores patrimoniais e parceiros imobiliários na Região de Aveiro. Diga quanto quer receber: estudo de mercado,
              relatório da casa e orçamentos de obra incluídos, sem comissão a somar.
            </p>
          </div>
          {FOOT.map((c) => (
            <div key={c.t} className="q3d-rise-soft col-span-1 md:col-span-2">
              <p className="text-[13px] font-medium text-[#221A16]">{c.t}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map((l) => (
                  <li key={l.label} className="break-words text-[14px] text-neutral-500">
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
          className="q3d-rise-soft pointer-events-none mt-14 select-none whitespace-nowrap text-center font-light leading-[0.8] text-[#221A16]"
          style={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "24vw", letterSpacing: "0.01em", textIndent: "0.01em", marginInline: "calc(50% - 50vw)" }}
        >
          QAMAR
        </p>
        <div className="mt-6 flex flex-col items-start gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-600 md:flex-row md:items-center md:gap-6">
          <p>© {new Date().getFullYear()} Qamar Properties · {SITE.addressDisplay}</p>
          <span aria-hidden="true" className="hidden text-neutral-300 md:inline">·</span>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="transition-colors hover:text-[#221A16]">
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
  { q: "Quanto recebe", a: "O valor que nos disser, fixado por escrito antes de começarmos. Sem comissão a somar." },
  { q: "Como ganhamos", a: "Só com o que conseguirmos acima desse valor. Se vendermos exatamente pelo seu valor, ganhamos zero." },
];
export function MonoAbout() {
  return (
    <section id="o-que-fazemos" className="bg-[#F5F0EA] px-5 pb-8 pt-16 md:px-[5vw] md:pb-10 md:pt-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-9 md:grid-cols-12 md:gap-10">
        <motion.div className="md:col-span-6" {...fadeUp()}>
          <h2 className="font-medium leading-[1.04] tracking-[-0.035em] text-[#221A16]" style={{ fontSize: "clamp(34px, 4.6vw, 76px)" }}>
            Vendemos a sua casa. O preço é o que <span className="text-[#93664C]">quer receber.</span>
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

export function MonoHome() {
  return (
    <div className="mono-root" style={{ fontFamily: SANS }}>
      <MonoAbout />
      <MonoStatement />
      <MonoResults />
      <MonoCards />
      <MonoFounders />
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
      <MonoStats />
      <MonoLinks />
      <MonoFaq />
      <MonoQuote />
      <MonoFooter />
    </div>
  );
}
