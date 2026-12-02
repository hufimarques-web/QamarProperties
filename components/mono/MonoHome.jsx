"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, animate, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { CONCELHOS } from "@/lib/locais";
import { TOOLS } from "@/lib/tools";
import { SANS } from "./MonoHero";
import { CompactSim, StickyCta } from "./Conversion";
import { RoomTunnel } from "./RoomTunnel";
import { useIsMobile } from "@/components/shared/MobileCascade";
import { img as rimg } from "@/lib/img";

// Página inicial no computador, ao estilo do template MONO (v0):
// branco, Inter, muito espaço, imagens grandes e transições presas ao scroll.

const EASE = [0.16, 1, 0.3, 1];
const INK = "#0A0A0A";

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
    <p className={`text-[11px] font-medium uppercase tracking-[0.2em] ${light ? "text-white/60" : "text-neutral-500"}`}>
      {children}
    </p>
  );
}

// ── 1. Frases que sobem com o scroll (como "Sustainable Architecture.") ──
// Seguem o scroll: cada frase sobe de baixo, pára ao centro para se ler e continua a subir
// enquanto a seguinte já vem a entrar. Nunca há ecrã vazio: a primeira já está ao centro.
function Phrase({ p, i, n, children }) {
  const s = i / n;
  const e = (i + 1) / n;
  const first = i === 0;
  const last = i === n - 1;
  const at = [];
  const op = [];
  const ys = [];
  if (!first) {
    at.push(s - 0.09, s + 0.05);
    op.push(0, 1);
    ys.push("38vh", "0vh");
  } else {
    at.push(0);
    op.push(1);
    ys.push("0vh");
  }
  if (!last) {
    at.push(e - 0.05, e + 0.09);
    op.push(1, 0);
    ys.push("0vh", "-38vh");
  } else {
    at.push(1);
    op.push(1);
    ys.push("0vh");
  }
  const opacity = useTransform(p, at, op);
  const y = useTransform(p, at, ys);
  return (
    <motion.h2
      className="absolute inset-x-0 px-6 text-center font-medium tracking-[-0.035em] text-[#0A0A0A] will-change-transform"
      style={{ opacity, y, fontSize: "clamp(42px, 5.6vw, 96px)", lineHeight: 1 }}
    >
      {children}
    </motion.h2>
  );
}

export function MonoStatement() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lines = ["Diga quanto quer receber.", "A venda mais rápida do mercado.", "Sem comissão a somar."];
  return (
    <section ref={ref} data-scene data-scene-duration="2.4" data-scene-stops="0,0.5,1" className="relative h-[240vh] bg-white">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden md:h-screen">
        {lines.map((l, i) => (
          <Phrase key={l} p={p} i={i} n={lines.length}>
            {l}
          </Phrase>
        ))}
      </div>
    </section>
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
    <section className="bg-white px-4 py-20 md:px-[5vw] md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10">
          <motion.div className="md:col-span-6" {...fadeUp()}>
            <Eyebrow>Valorizar</Eyebrow>
            <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.4vw, 72px)", color: INK }}>
              Mais do que
              <br />
              fotografias.
            </h2>
          </motion.div>
          <motion.div className="md:col-span-5 md:col-start-8" {...fadeUp(0.1)}>
            <p className="text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">
              Para além da fotografia e das plantas, cada casa leva o relatório do seu estado e os orçamentos de obra. O comprador
              decide com toda a informação, e a venda avança com mais segurança e rapidez. Tudo por nossa conta.
            </p>
          </motion.div>
        </div>

        {/* telemóvel: cartões que deslizam na horizontal (a página desce depressa); computador: grelha */}
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:border-t md:border-neutral-200 md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {DELIVERABLES.map((d, i) => (
            <motion.li
              key={d.t}
              className="flex w-[72vw] shrink-0 snap-start flex-col border border-neutral-200 p-5 md:w-auto md:flex-row md:gap-4 md:border-0 md:border-b md:px-0 md:py-6 md:pr-8"
              {...fadeUp((i % 3) * 0.08)}
            >
              <span className="text-[12px] font-medium tabular-nums text-neutral-600 md:mt-[3px]">{String(i + 1).padStart(2, "0")}</span>
              <div className="mt-3 md:mt-0">
                <p className="text-[17px] font-medium tracking-[-0.01em] text-[#0A0A0A]">{d.t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-500">{d.d}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 md:mt-16 md:auto-rows-[clamp(200px,19vw,290px)] md:grid-cols-4 md:gap-4">
          {TILES.map((t, i) => (
            <motion.figure
              key={t.src}
              className={`group relative overflow-hidden rounded-[3px] border border-neutral-200 bg-[#F7F7F5] ${t.cls}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 4) * 0.08 }}
            >
              <img
                {...rimg(t.src)}
                alt={t.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 3. Secção escura: três etapas sobre a mesma imagem ──
const STAGES = [
  { t: "Estudo de mercado.", d: "Vendas reais, não anúncios. Recebe-o antes de nos dizer o seu valor." },
  { t: "Valorização.", d: "Relatório da casa, orçamentos de obra, dossier e fotografia. Por nossa conta." },
  { t: "Escritura em 60 dias.", d: "Nunca abaixo do seu valor líquido. Se não vendermos, saímos." },
];

function Stage({ p, i, s }) {
  const a = 0.04 + i * 0.19;
  const b = a + 0.19;
  const last = i === STAGES.length - 1;
  const range = last ? [a, a + 0.06, 0.6, 0.66] : [a, a + 0.06, b - 0.04, b];
  const opacity = useTransform(p, range, [0, 1, 1, 0]);
  const y = useTransform(p, range, [40, 0, 0, -40]);
  return (
    <motion.div className="will-change-transform [backface-visibility:hidden] absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white" style={{ opacity, y }}>
      <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.24em] text-white/60">
        0{i + 1} / 03
      </p>
      <h2 className="font-medium tracking-[-0.035em]" style={{ fontSize: "clamp(44px, 6.4vw, 112px)", lineHeight: 1 }}>
        {s.t}
      </h2>
      <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/80 md:text-[18px]">{s.d}</p>
    </motion.div>
  );
}

export function MonoStages() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mobile = useIsMobile();
  const scale = useTransform(p, [0, 0.62], [1.18, 1]);
  // a imagem fecha-se num cartão e as outras duas fotos entram: ao lado (computador) ou em cima e em baixo (telemóvel)
  const clip = useTransform(p, [0.64, 0.95], ["inset(0% 0% 0% 0%)", mobile ? "inset(36% 5% 36% 5%)" : "inset(9% 23% 9% 23%)"]);
  const shade = useTransform(p, [0, 0.62, 0.8], [0.45, 0.4, 0.1]);
  const leftX = useTransform(p, [0.68, 0.98], ["-110%", "0%"]);
  const rightX = useTransform(p, [0.68, 0.98], ["110%", "0%"]);
  return (
    <section ref={ref} data-scene data-scene-duration="5" data-scene-stops="0.145,0.335,0.54,0.98" className="relative h-[380vh] bg-[#0A0A0A]" style={{ fontFamily: SANS }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden md:h-screen">
        <motion.div className="will-change-transform [backface-visibility:hidden] absolute inset-0" style={{ clipPath: clip }}>
          <motion.img
            {...rimg("/real/aveiro-canal-tarde.jpg")}
            alt="Canal de Aveiro ao fim da tarde"
            className="will-change-transform [backface-visibility:hidden] absolute inset-0 h-full w-full object-cover"
            style={{ scale }}
          />
          <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
          {STAGES.map((s, i) => (
            <Stage key={s.t} p={p} i={i} s={s} />
          ))}
        </motion.div>
        <motion.div className="absolute left-[5vw] right-[5vw] top-[11%] h-[23%] overflow-hidden md:bottom-[9%] md:left-[2vw] md:right-auto md:top-[9%] md:h-auto md:w-[19vw]" style={{ x: leftX }}>
          <img {...rimg("/pessoas/casal-cozinha.jpg")} alt="Casal a rir na cozinha de casa" className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
        <motion.div className="absolute bottom-[11%] left-[5vw] right-[5vw] h-[23%] overflow-hidden md:bottom-[9%] md:left-auto md:right-[2vw] md:top-[9%] md:h-auto md:w-[19vw]" style={{ x: rightX }}>
          <img {...rimg("/real/lisboa-quarto.jpg")} alt="Quarto de um apartamento em Lisboa" className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}

// ── 4. Imagem que cresce no preto ──
export function MonoGrow() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mobile = useIsMobile();
  const w = useTransform(p, [0, 0.6], [mobile ? "72vw" : "44vw", "100vw"]);
  const h = useTransform(p, [0, 0.6], [mobile ? "48svh" : "52vh", mobile ? "100svh" : "100vh"]);
  const radius = useTransform(p, [0, 0.6], [6, 0]);
  const imgScale = useTransform(p, [0, 1], [1.25, 1]);
  const textOpacity = useTransform(p, [0.62, 0.78], [0, 1]);
  const textY = useTransform(p, [0.62, 0.78], [40, 0]);
  return (
    <section ref={ref} data-scene data-scene-duration="2.2" className="relative h-[260vh] bg-black" style={{ fontFamily: SANS }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden md:h-screen">
        <motion.div className="relative overflow-hidden" style={{ width: w, height: h, borderRadius: radius }}>
          <motion.img
            {...rimg("/real/defeito-infiltracao.jpg")}
            alt="Teto e parede com infiltração e estuque a cair"
            className="will-change-transform [backface-visibility:hidden] absolute inset-0 h-full w-full object-cover"
            style={{ scale: imgScale }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
          {/* nota de relatório: o defeito escrito, como o comprador o recebe */}
          <motion.div
            className="will-change-transform [backface-visibility:hidden] absolute right-[6vw] top-[16vh] hidden w-[300px] bg-white px-5 py-4 text-[#0A0A0A] shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:block"
            style={{ opacity: textOpacity, y: textY }}
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-600">Relatório da casa · Exemplo</p>
            <p className="mt-2 text-[15px] font-medium leading-snug">Infiltração no teto da sala</p>
            <div className="mt-3 flex items-baseline justify-between border-t border-neutral-200 pt-3 text-[13px]">
              <span className="text-neutral-500">Reparação estimada</span>
              <span className="font-medium tabular-nums">2 800 €</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between text-[13px]">
              <span className="text-neutral-500">Orçamento de obra</span>
              <span className="font-medium">Incluído</span>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-neutral-600">
              Damos o valor e apresentamos o orçamento, caso seja preciso agir de imediato. Escrito e enviado ao comprador antes da visita.
            </p>
          </motion.div>
          <motion.div className="will-change-transform [backface-visibility:hidden] absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] px-4 text-white md:bottom-[12vh] md:px-[6vw]" style={{ opacity: textOpacity, y: textY }}>
            {/* telemóvel: a nota do relatório entra no texto, para não tapar o título */}
            <div className="mb-6 w-full max-w-[320px] bg-white px-4 py-3 text-[#0A0A0A] shadow-[0_14px_40px_rgba(0,0,0,0.35)] md:hidden">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-600">Relatório da casa · Exemplo</p>
              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <p className="text-[14px] font-medium leading-snug">Infiltração no teto da sala</p>
                <p className="shrink-0 text-[13px] font-medium tabular-nums">2 800 €</p>
              </div>
            </div>
            <Eyebrow light>Transparência</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-medium tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.6vw, 80px)", lineHeight: 1.02 }}>
              Mostramos os defeitos antes da visita.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/80 md:text-[17px]">
              Infiltrações, fissuras, obras por legalizar: o que encontrarmos na casa vai por escrito, com a reparação estimada e o
              orçamento de obra, para agir de imediato se for preciso. Tudo é conhecido antes da escritura.
            </p>
            <Link href="/depoimentos" className="btn-lux btn-lux--solid-light mt-8">
              Ver como trabalhamos
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ── 5. Três cartões (como "Compact / Standard / Premium") ──
const CARDS = [
  { title: "Vender", alt: "Ilustração 3D de notas e moedas com uma chave: vender a casa pelo valor que quer receber", text: "Diga quanto quer receber. Valor líquido, sem comissão.", meta: "0 € comissão", img: "/ilustracoes/porta-vender.jpg", action: openSeller },
  { title: "Comprar", alt: "Ilustração 3D de uma casa nova com a chave à porta: comprar casa em Aveiro", text: "Casas antes dos portais, com o crédito já simulado.", meta: "Base de compradores", img: "/ilustracoes/porta-comprar.jpg", href: "/oportunidades" },
  { title: "Fazer as contas", alt: "Ilustração 3D de uma calculadora: simular quanto recebe na venda", text: "Quanto recebe pela sua casa, ao euro?", meta: "Simulador", img: "/ilustracoes/porta-contas.jpg", action: openSim },
];

export function MonoCards() {
  return (
    <section className="bg-white px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10" {...fadeUp()}>
          <div>
            <Eyebrow>Por onde começar</Eyebrow>
            <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.4vw, 72px)", color: INK }}>
              Três portas de entrada.
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-neutral-600">
            Quem vende, quem compra e quem ainda está a fazer contas. Escolha a sua.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-3 md:gap-6">
          {CARDS.map((c, i) => {
            const inner = (
              <>
                <div className="relative aspect-square overflow-hidden rounded-[3px] bg-[#F4F3F0] md:aspect-[4/5]">
                  <img
                    {...rimg(c.img)}
                    alt={c.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-1 text-left md:mt-5 md:flex-row md:items-start md:justify-between md:gap-6">
                  <div className="md:order-1">
                    <h3 className="text-[19px] font-medium tracking-[-0.01em] text-[#0A0A0A]">{c.title}</h3>
                    <p className="mt-1.5 max-w-[30ch] text-[14px] leading-relaxed text-neutral-500">{c.text}</p>
                  </div>
                  <p className="order-first text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-600 md:order-2 md:shrink-0 md:text-[15px] md:normal-case md:tracking-normal md:text-[#0A0A0A]">{c.meta}</p>
                </div>
              </>
            );
            return (
              <motion.div key={c.title} {...fadeUp(i * 0.1)}>
                {c.href ? (
                  <Link href={c.href} className="group block">
                    {inner}
                  </Link>
                ) : (
                  <button type="button" onClick={c.action} className="group block w-full">
                    {inner}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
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
  return (
    <section className="bg-white py-20 md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px] px-4 md:px-[5vw]">
        <motion.div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10" {...fadeUp()}>
          <div className="md:col-span-7">
            <Eyebrow>Para quem vende e para quem compra</Eyebrow>
            <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(38px, 4.4vw, 72px)", color: INK }}>
              Decisões tranquilas.
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-neutral-600 md:col-span-4 md:col-start-9">
            Vender ou comprar casa é uma das decisões mais importantes de uma família. Tratamos dela com tempo, rigor e tudo por escrito.
          </p>
        </motion.div>
      </div>
      {/* telemóvel: fila que desliza na horizontal; computador: três colunas */}
      <div className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-auto md:mt-16 md:grid md:max-w-[1400px] md:grid-cols-3 md:gap-4 md:overflow-visible md:px-[5vw] [&::-webkit-scrollbar]:hidden">
        {MOMENTS.map((m, i) => (
          <motion.figure key={m.src} className="w-[78vw] shrink-0 snap-start md:w-auto" {...fadeUp(i * 0.08)}>
            <div className="overflow-hidden rounded-[3px] bg-neutral-100">
              <img {...rimg(m.src)} alt={m.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]" />
            </div>
            <figcaption className="mt-4">
              <p className="text-[18px] font-medium tracking-[-0.015em] text-[#0A0A0A]">{m.t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-neutral-500">{m.d}</p>
            </figcaption>
          </motion.figure>
        ))}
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
  { k: "Prazo para vender", parts: [{ from: 0, to: 60 }], fmt: ([a]) => `${a} dias`, note: "A venda mais rápida do mercado" },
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
  const imgIn = useInView(ref, { once: true, amount: 0.15 });
  return (
    <section ref={ref} className="bg-white" style={{ fontFamily: SANS }}>
      <div className="relative h-[62svh] overflow-hidden md:h-[78vh]">
        <motion.img
          {...rimg("/real/lisboa-fachada-cor.jpg")}
          alt="Prédios de habitação em Lisboa"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={imgIn ? { scale: 1 } : {}}
          transition={{ duration: 2.2, ease: EASE }}
          loading="lazy"
        />
      </div>
      <div ref={rowRef} className="grid grid-cols-1 border-b border-neutral-200 md:grid-cols-3">
        {STATS.map((s, i) => (
          <motion.div
            key={s.k}
            className={`relative px-4 py-10 text-center md:px-[3vw] md:py-12 ${i > 0 ? "border-t border-neutral-200 md:border-l md:border-t-0" : ""}`}
            {...fadeUp(i * 0.12)}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">{s.k}</p>
            <p className="mt-4 font-normal tracking-[-0.03em] text-[#0A0A0A]" style={{ fontSize: "clamp(36px, 3.6vw, 60px)", lineHeight: 1 }}>
              <StatValue stat={s} delay={0.15 + i * 0.18} />
            </p>
            {/* linha que se desenha por baixo do número */}
            <motion.span
              aria-hidden="true"
              className="mx-auto mt-5 block h-px w-12 origin-left bg-[#0A0A0A]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: rowInView ? 1 : 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 + i * 0.18 }}
            />
            {s.note && (
              <motion.p
                className="mx-auto mt-3 max-w-[30ch] text-[13px] leading-snug text-neutral-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: rowInView ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 1.6 + i * 0.18 }}
              >
                {s.note}
              </motion.p>
            )}
          </motion.div>
        ))}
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
  "Se vendermos pelo seu valor, ganhamos zero. O que conseguirmos acima é a nossa remuneração. Se não vendermos em 60 dias, saímos — e fica com tudo o que produzimos para a sua casa.";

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
    <section ref={ref} data-hide-cta className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black py-24 pb-[calc(6rem+env(safe-area-inset-bottom))] md:min-h-[100vh] md:pb-24" style={{ fontFamily: SANS }}>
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
      <div className="relative z-10 max-w-5xl px-6 text-center text-white md:px-[6vw]">
        <Typewriter
          text={QUOTE}
          onDone={() => setTyped(true)}
          className="font-normal tracking-[-0.02em]"
          style={{ fontSize: "clamp(24px, 2.9vw, 50px)", lineHeight: 1.25 }}
        />
        <motion.ul
          className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2 md:mt-10"
          initial={{ opacity: 0, y: 16 }}
          animate={typed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {KEEP.map((k) => (
            <li key={k} className="border border-white/30 bg-white/10 px-3 py-1.5 text-[13px] text-white/90 backdrop-blur-sm">
              {k}
            </li>
          ))}
        </motion.ul>
        <motion.div
          className={`mt-8 flex flex-col items-center justify-center gap-3 md:mt-10 md:flex-row md:gap-4 ${typed ? "" : "pointer-events-none"}`}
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
    </section>
  );
}

// ── 7c. Onde trabalhamos: ligações internas para as zonas e as ferramentas (SEO) ──
export function MonoLinks() {
  const cols = [
    { t: "Vender casa em", base: "/vender-casa", all: "Todas as zonas", items: CONCELHOS },
    { t: "Comprar casa em", base: "/comprar-casa", all: "Todas as zonas", items: CONCELHOS },
  ];
  return (
    <section className="bg-white px-4 py-20 md:px-[5vw] md:py-28" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10" {...fadeUp()}>
          <div className="md:col-span-5">
            <Eyebrow>Onde trabalhamos</Eyebrow>
            <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(36px, 3.8vw, 60px)", color: INK }}>
              Toda a Região de Aveiro.
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-neutral-600 md:col-span-5 md:col-start-8">
            Do centro de Aveiro às praias de Ílhavo e Vagos, da Bairrada a Ovar. Escolha a zona, ou use as ferramentas para fazer as
            contas antes de decidir.
          </p>
        </motion.div>
        <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-3">
          {cols.map((c) => (
            <div key={c.t}>
              <p className="text-[13px] font-medium text-[#0A0A0A]">{c.t}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 border-t border-neutral-200">
                {c.items.map((l) => (
                  <li key={l.slug} className="border-b border-neutral-200">
                    <Link href={`${c.base}/${l.slug}`} className="block py-2.5 text-[14px] text-neutral-600 transition-colors hover:text-[#0A0A0A]">
                      {l.nome}
                    </Link>
                  </li>
                ))}
                <li className="border-b border-neutral-200">
                  <Link href={c.base} className="block py-2.5 text-[14px] font-medium text-[#0A0A0A]">
                    {c.all} →
                  </Link>
                </li>
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[13px] font-medium text-[#0A0A0A]">Ferramentas grátis</p>
            <ul className="mt-4 border-t border-neutral-200">
              {TOOLS.map((t) => (
                <li key={t.slug} className="border-b border-neutral-200">
                  <Link href={`/ferramentas/${t.slug}`} className="block py-2.5 text-[14px] text-neutral-600 transition-colors hover:text-[#0A0A0A]">
                    {t.nome}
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
    <section className="bg-white px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-12">
        <motion.div className="md:col-span-4" {...fadeUp()}>
          <Eyebrow>Perguntas</Eyebrow>
          <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.4vw, 72px)", color: INK }}>
            Respostas
            <br />
            claras.
          </h2>
          <Link href="/perguntas-frequentes" className="btn-lux btn-lux--link mt-8 text-[#0A0A0A]">
            Todas as perguntas
          </Link>
        </motion.div>
        <div className="border-t border-neutral-200 md:col-span-7 md:col-start-6">
          {list.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-neutral-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                >
                  <span className="text-[16px] font-medium md:text-[18px] tracking-[-0.01em] text-[#0A0A0A]">{f.q}</span>
                  <span className={`text-2xl font-light text-neutral-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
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
                      <p className="max-w-2xl pb-7 text-[16px] leading-relaxed text-neutral-600">{f.a}</p>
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
    <footer data-hide-cta className="bg-white px-4 pb-10 pt-16 md:px-[5vw] md:pt-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px] border-t border-neutral-200 pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <img src="/logo/qamar-logo-dark.webp" alt="Qamar Properties" width={912} height={144} loading="lazy" className="h-10 w-auto md:h-11" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-neutral-500">
              A venda mais proativa do mercado, na Região de Aveiro. Diga quanto quer receber: estudo de mercado, relatório da casa e
              orçamentos de obra incluídos, sem comissão a somar.
            </p>
          </div>
          {FOOT.map((c) => (
            <div key={c.t} className="col-span-1 md:col-span-2">
              <p className="text-[13px] font-medium text-[#0A0A0A]">{c.t}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map((l) => (
                  <li key={l.label} className="break-words text-[14px] text-neutral-500">
                    {l.onClick ? (
                      <button type="button" onClick={l.onClick} className="text-left transition-colors hover:text-[#0A0A0A]">
                        {l.label}
                      </button>
                    ) : l.href ? (
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="transition-colors hover:text-[#0A0A0A]"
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
          <span className="font-medium text-[#0A0A0A]">Vender e comprar casa em: </span>
          {CONCELHOS.map((l, i) => (
            <React.Fragment key={l.slug}>
              {i > 0 && " · "}
              <Link href={`/vender-casa/${l.slug}`} className="transition-colors hover:text-[#0A0A0A]">
                {l.nome}
              </Link>
            </React.Fragment>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Qamar Properties · {SITE.addressDisplay}</p>
          <a href="#top" className="transition-colors hover:text-[#0A0A0A]">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── Página completa no telemóvel: o mesmo design e as mesmas cenas do computador ──
// As secções seguem-se umas às outras (sem cascata). As cenas presas ao scroll
// (frases, túnel, etapas, imagem que cresce) tocam como no computador.
export function MonoMobileHome() {
  return (
    <div className="mono-root md:hidden" style={{ fontFamily: SANS }}>
      <MonoStatement />
      <MonoGallery />
      <RoomTunnel />
      {/* o processo (túnel) e, logo a seguir, quanto ficaria com o modelo habitual de comissão */}
      <section className="bg-white px-5 pb-20 pt-16">
        <CompactSim />
      </section>
      <MonoStages />
      <MonoGrow />
      <MonoCards />
      <MonoPeople />
      <MonoStats />
      <MonoQuote />
      <MonoLinks />
      <MonoFaq />
      <MonoFooter />
    </div>
  );
}

// ── Página completa (só computador) ──
export function MonoHome() {
  return (
    <div className="mono-root hidden md:block" style={{ fontFamily: SANS }}>
      <MonoStatement />
      <MonoGallery />
      <RoomTunnel />
      <MonoStages />
      <MonoGrow />
      <MonoCards />
      <MonoPeople />
      <MonoStats />
      <MonoQuote />
      <MonoLinks />
      <MonoFaq />
      <MonoFooter />
      <StickyCta />
    </div>
  );
}
