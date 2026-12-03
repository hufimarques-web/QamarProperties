"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, animate, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/faqs";
import { SANS } from "./MonoHero";
import { CompactSim, StickyCta } from "./Conversion";
import { RoomTunnel } from "./RoomTunnel";
import { useIsMobile } from "@/components/shared/MobileCascade";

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

// ── 1. A promessa, em três frases presas ao scroll ──
// Ecrã preso enquanto se desce. Cada frase ocupa um terço do caminho: as palavras
// passam de cinzento claro a preto à medida que se lê, com uma nota por baixo.
// Em cima, a contagem; em baixo, três barras que enchem (valor, prazo, comissão).
const PROMISE = [
  { k: "Valor", img: "/real/sala-janelas.jpg", t: "Diga quanto *quer receber.*", d: "Fixamos consigo o valor líquido antes de começar. É esse que recebe na escritura." },
  { k: "Prazo", img: "/casas/sala.jpg", t: "Vendemos em *60 dias.*", d: "Estudo de mercado, fotografia, renders e compradores com crédito já simulado." },
  { k: "Comissão", img: "/real/apt-sala-mesa.jpg", t: "Sem comissão *a somar.*", d: "Só ganhamos se vendermos acima do valor que nos disse. Nunca à sua custa." },
];

const PSERIF = "'Cormorant Garamond', Georgia, serif";
const plain = (t) => t.replace(/\*/g, "");
// "Diga quanto *quer receber.*" → palavras, com as que estão entre * em itálico
const splitWords = (t) => {
  let it = false;
  return t.split(" ").map((w) => {
    const start = w.startsWith("*");
    if (start) it = true;
    const out = { w: w.replace(/\*/g, ""), it };
    if (w.endsWith("*")) it = false;
    return out;
  });
};

function PromiseWord({ p, a, b, italic, children }) {
  const opacity = useTransform(p, [a, b], [0.14, 1]);
  return (
    <motion.span className={`inline-block pr-[0.22em] ${italic ? "italic" : ""}`} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

function PromiseLine({ p, i, n, item }) {
  const s = i / n;
  const e = (i + 1) / n;
  const first = i === 0;
  const last = i === n - 1;
  const at = first ? [0] : [s + 0.004, s + 0.045];
  const ys = first ? ["0%"] : ["40%", "0%"];
  const ops = first ? [1] : [0, 1];
  if (!last) {
    at.push(e - 0.045, e - 0.004);
    ys.push("0%", "-40%");
    ops.push(1, 0);
  } else {
    at.push(1);
    ys.push("0%");
    ops.push(1);
  }
  const y = useTransform(p, at, ys);
  const opacity = useTransform(p, at, ops);
  const words = splitWords(item.t);
  // as palavras enchem na primeira metade do terço; a nota entra a seguir
  const span = (e - s) * 0.5;
  const w0 = first ? 0 : 0.03;
  const noteOpacity = useTransform(p, first ? [0, 1] : [s + w0 + span * 0.8, s + w0 + span * 1.1], first ? [1, 1] : [0, 1]);
  return (
    <motion.div className="absolute inset-x-0 top-[6%] md:top-1/2 md:-translate-y-1/2" style={{ opacity }} aria-hidden={i > 0}>
      <motion.div style={{ y }}>
        <h2
          className="max-w-[13ch] leading-[1.02] text-[#1A1714] md:max-w-[15ch]"
          style={{ fontFamily: PSERIF, fontWeight: 400, fontSize: "clamp(48px, 6.6vw, 124px)" }}
        >
          {words.map((w, k) =>
            first ? (
              // a primeira frase acende sozinha ao chegar (a página chega aqui já parada)
              <motion.span
                key={k}
                className={`inline-block pr-[0.22em] ${w.it ? "italic" : ""}`}
                initial={{ opacity: 0.14, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.15 + k * 0.12 }}
              >
                {w.w}
              </motion.span>
            ) : (
              <PromiseWord key={k} p={p} italic={w.it} a={s + w0 + (k / words.length) * span} b={s + w0 + ((k + 1) / words.length) * span}>
                {w.w}
              </PromiseWord>
            )
          )}
        </h2>
        <motion.p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-[#6B645C] md:mt-10 md:text-[17px]" style={{ opacity: noteOpacity }}>
          {item.d}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function PromiseImage({ p, i, n, item }) {
  const s = i / n;
  const e = (i + 1) / n;
  const at = i === 0 ? [0] : [s - 0.01, s + 0.05];
  const ops = i === 0 ? [1] : [0, 1];
  const sc = i === 0 ? [1] : [1.12, 1];
  if (i < n - 1) {
    at.push(e - 0.01, e + 0.05);
    ops.push(1, 0);
    sc.push(1, 1);
  } else {
    at.push(1);
    ops.push(1);
    sc.push(1);
  }
  const opacity = useTransform(p, at, ops);
  return (
    <motion.div className="absolute inset-0 overflow-hidden" style={{ opacity }}>
      <img src={item.img} alt="" className="h-full w-full object-cover" />
    </motion.div>
  );
}

function PromiseBar({ p, i, n, item }) {
  const width = useTransform(p, [i / n, (i + 1) / n], ["0%", "100%"]);
  const color = useTransform(p, [i / n - 0.001, i / n], ["#A3A3A3", "#0A0A0A"]);
  return (
    <div>
      <div className="relative h-px bg-neutral-200">
        <motion.div className="absolute inset-y-0 left-0 bg-[#0A0A0A]" style={{ width }} />
      </div>
      <motion.p className="mt-3 flex gap-3 text-[12px] font-medium md:text-[13px]" style={{ color }}>
        <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
        {item.k}
      </motion.p>
    </div>
  );
}

function PromiseCount({ p, n }) {
  const [k, setK] = useState(1);
  useEffect(() => p.on("change", (v) => setK(Math.min(n, Math.floor(v * n) + 1))), [p, n]);
  return (
    <span className="tabular-nums">
      {String(k).padStart(2, "0")} <span className="text-neutral-300">/ {String(n).padStart(2, "0")}</span>
    </span>
  );
}

// medida da caixa da fotografia dentro do ecrã preso, e do próprio ecrã
function useBox(boxRef) {
  const [box, setBox] = useState(null);
  useEffect(() => {
    const measure = () => {
      const el = boxRef.current;
      const stick = el?.closest("[data-promise-stick]");
      if (!el || !stick) return;
      const r = el.getBoundingClientRect();
      const st = stick.getBoundingClientRect();
      setBox({ x: r.left - st.left, y: r.top - st.top, w: r.width, h: r.height, W: st.width, H: st.height });
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [boxRef]);
  return box;
}

// a fotografia em ecrã inteiro reduzida até ao tamanho da caixa: a caixa tem a mesma
// proporção do ecrã, por isso pequena e grande mostram exatamente o mesmo enquadramento
const smooth = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
function useFrame(box, g) {
  const k = (v) => smooth(Math.max(0, Math.min(1, v)));
  const s0 = box ? box.w / box.W : 0.3;
  const x0 = box ? box.x + box.w / 2 - box.W / 2 : 0;
  const y0 = box ? box.y + box.h / 2 - box.H / 2 : 0;
  const scale = useTransform(g, (v) => s0 + (1 - s0) * k(v));
  const x = useTransform(g, (v) => x0 * (1 - k(v)));
  const y = useTransform(g, (v) => y0 * (1 - k(v)));
  return { scale, x, y };
}

// passagem entre dois pontos: a fotografia do ponto atual abre até encher o ecrã e,
// já com a fotografia do ponto seguinte, volta a fechar para a caixa
function PromiseOpen({ p, box, at, from, to }) {
  const W = 0.075;
  const g = useTransform(p, [at - W, at, at + W], [0, 1, 0]);
  const frame = useFrame(box, g);
  const show = useTransform(p, [at - W, at - W + 0.002, at + W - 0.002, at + W], [0, 1, 1, 0]);
  const before = useTransform(p, [at - 0.001, at + 0.001], [1, 0]);
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" style={{ ...frame, opacity: show }} aria-hidden="true">
      <img src={to} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <motion.img src={from} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: before }} />
    </motion.div>
  );
}

// no fim, a última fotografia abre até encher o ecrã e fica assim até a secção seguinte entrar
function PromiseEnd({ p, box, src }) {
  const g = useTransform(p, [0.86, 0.98], [0, 1]);
  const frame = useFrame(box, g);
  const show = useTransform(p, [0.859, 0.861], [0, 1]);
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" style={{ ...frame, opacity: show }} aria-hidden="true">
      <img src={src} alt="" className="h-full w-full object-cover" />
    </motion.div>
  );
}

export function MonoStatement() {
  const ref = useRef(null);
  const boxRef = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = PROMISE.length;
  const box = useBox(boxRef);
  // os três pontos usam os primeiros 85% do caminho; o resto é a última fotografia a abrir
  const q = useTransform(p, [0, 0.85], [0, 1]);
  return (
    <section ref={ref} className="relative h-[420vh] bg-[#F5F3EE]" style={{ fontFamily: SANS }}>
      <h2 className="sr-only">{PROMISE.map((x) => plain(x.t)).join(" ")}</h2>
      <div data-promise-stick className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-24 md:h-screen md:px-[5vw] md:pb-24 md:pt-28">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          <span>A nossa promessa</span>
          <PromiseCount p={q} n={n} />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4 md:gap-8">
          {PROMISE.map((item, i) => (
            <PromiseBar key={item.k} p={q} i={i} n={n} item={item} />
          ))}
        </div>
        <div className="relative flex-1">
          {PROMISE.map((item, i) => (
            <PromiseLine key={item.k} p={q} i={i} n={n} item={item} />
          ))}
          {/* fotografia pequena à direita, troca com a frase */}
          <div
            ref={boxRef}
            className="absolute bottom-0 right-0 w-[34vw] bg-neutral-200 md:bottom-auto md:top-1/2 md:w-[min(32vw,480px)] md:-translate-y-1/2"
            style={{ aspectRatio: box ? `${box.W} / ${box.H}` : "16 / 10" }}
          >
            {PROMISE.map((item, i) => (
              <PromiseImage key={item.k} p={q} i={i} n={n} item={item} />
            ))}
          </div>
        </div>
        {/* ao passar de um ponto para o seguinte, a fotografia abre e fecha */}
        {PROMISE.slice(0, -1).map((item, i) => (
          <PromiseOpen key={item.k} p={q} box={box} at={(i + 1) / n} from={item.img} to={PROMISE[i + 1].img} />
        ))}
        <PromiseEnd p={p} box={box} src={PROMISE[n - 1].img} />
      </div>
    </section>
  );
}

// ── 2. O que produzimos: lista numerada com imagem presa ao lado ──
// (como os índices de projetos de estúdios premiados: a linha ativa fica a preto
// e a imagem ao lado revela-se de baixo para cima)
const MADE = [
  { t: "Fotografia profissional", d: "Luz natural e cada divisão no melhor ângulo. É a primeira coisa que o comprador vê.", src: "/casas/fachada.jpg", alt: "Fachada de moradia com piscina" },
  { t: "Renders à escala", d: "A casa como pode ficar, desenhada com as medidas reais de cada divisão.", src: "/casas/sala.jpg", alt: "Sala decorada com luz natural" },
  { t: "Plantas", d: "Áreas certas e alternativas de layout, para o comprador imaginar a vida lá dentro.", src: "/casas/cozinha.jpg", alt: "Cozinha comprida em madeira clara" },
  { t: "Orçamento de obra", d: "Quanto custa cada melhoria, com valores de empreiteiro. Sem surpresas depois da escritura.", src: "/casas/acabamentos.jpg", alt: "Pormenor de acabamentos" },
  { t: "Dossier da casa", d: "Documentos, certificados e relatório técnico num só sítio, prontos para o banco.", src: "/casas/quarto.jpg", alt: "Quarto claro com janela" },
];

function MadeRow({ m, i, active, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const on = active === i;
  return (
    <li ref={ref} className="border-t border-neutral-200 py-8 md:flex md:min-h-[68vh] md:flex-col md:justify-center md:py-12">
      {/* telemóvel: cada linha com a sua imagem */}
      {/* a caixa de fora (sem recorte) é que deteta a entrada no ecrã; a de dentro abre de baixo para cima */}
      <motion.div className="mb-6 aspect-[4/3] md:hidden" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.div
          className="h-full w-full overflow-hidden"
          variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            src={m.src}
            alt={m.alt}
            loading="lazy"
            className="h-full w-full object-cover"
            variants={{ hidden: { scale: 1.18 }, show: { scale: 1 } }}
            transition={{ duration: 1.6, ease: EASE }}
          />
        </motion.div>
      </motion.div>
      <motion.div
        className="flex items-baseline gap-6 md:gap-10"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      >
        <span className={`w-10 shrink-0 text-[13px] tabular-nums transition-colors duration-500 md:text-[14px] ${on ? "text-[#0A0A0A]" : "text-neutral-400"}`}>
          {String(i + 1).padStart(2, "0")}
        </span>
        <div>
          <h3
            className={`font-medium leading-[1.02] tracking-[-0.035em] transition-colors duration-500 ${on ? "text-[#0A0A0A]" : "text-[#0A0A0A] md:text-neutral-300"}`}
            style={{ fontSize: "clamp(30px, 3.6vw, 58px)" }}
          >
            {m.t}
          </h3>
          <p
            className={`mt-4 max-w-[46ch] text-[15px] leading-relaxed text-neutral-600 transition-opacity duration-500 md:text-[16px] ${on ? "md:opacity-100" : "md:opacity-0"}`}
          >
            {m.d}
          </p>
        </div>
      </motion.div>
    </li>
  );
}

export function MonoGallery() {
  const [active, setActive] = useState(0);
  const onActive = React.useCallback((i) => setActive(i), []);
  return (
    <section className="bg-white px-5 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10" {...fadeUp()}>
          <div className="md:col-span-7">
            <Eyebrow>Valorizar · Tudo por nossa conta</Eyebrow>
            <h2 className="mt-5 font-medium leading-[0.98] tracking-[-0.04em]" style={{ fontSize: "clamp(44px, 6vw, 104px)", color: INK }}>
              Mostramos a casa
              <br />
              <span className="text-neutral-400">como pode ficar.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-neutral-600 md:col-span-4 md:col-start-9">
            O comprador vê o potencial da casa antes da visita. Cinco peças que produzimos para cada casa.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:mt-24 md:grid-cols-12 md:gap-10">
          {/* imagem presa: revela-se de baixo para cima a cada linha */}
          <div className="hidden md:col-span-6 md:block">
            <div className="sticky top-[14vh] aspect-[4/5] max-h-[72vh] w-full overflow-hidden bg-[#F2F1EE]">
              {MADE.map((m, i) => (
                <motion.img
                  key={m.src}
                  src={m.src}
                  alt={m.alt}
                  loading={i ? "lazy" : "eager"}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{
                    clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                    scale: i === active ? 1 : 1.08,
                  }}
                  transition={{ duration: 0.9, ease: EASE }}
                  style={{ zIndex: i }}
                />
              ))}
              <div className="absolute bottom-0 left-0 z-10 flex items-center gap-3 bg-white px-4 py-3 text-[12px] font-medium tabular-nums text-[#0A0A0A]">
                <span>{String(active + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-neutral-300" />
                <span className="text-neutral-400">{String(MADE.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>

          <ol className="md:col-span-6 md:pb-[20vh]">
            {MADE.map((m, i) => (
              <MadeRow key={m.t} m={m} i={i} active={active} onActive={onActive} />
            ))}
            <li className="border-t border-neutral-200 pt-8 text-[14px] leading-relaxed text-neutral-500">
              Se não vendermos, fica com todo o material que produzimos: estudo de mercado, fotografias, renders, plantas e dossier.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

// ── 3. Secção escura: três etapas sobre a mesma imagem ──
const STAGES = [
  { t: "Estudo de mercado.", d: "Vendas reais, não anúncios. Recebe-o antes de nos dizer o seu valor." },
  { t: "Valorização.", d: "Fotografia, renders e janela de propostas. Por nossa conta." },
  { t: "Escritura em 60 dias.", d: "Nunca abaixo do seu valor líquido. Se não vendermos, saímos." },
];

function Stage({ p, i, s }) {
  const a = 0.04 + i * 0.19;
  const b = a + 0.19;
  const last = i === STAGES.length - 1;
  const range = last ? [a, a + 0.06, 0.6, 0.66] : [a, a + 0.06, b - 0.04, b];
  const opacity = useTransform(p, range, [0, 1, 1, 0]);
  const blur = useTransform(p, range, ["blur(16px)", "blur(0px)", "blur(0px)", "blur(16px)"]);
  const y = useTransform(p, range, [40, 0, 0, -40]);
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white" style={{ opacity, filter: blur, y }}>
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
    <section ref={ref} data-scene data-scene-duration="5" data-scene-stops="0.145,0.335,0.54,0.98" className="relative h-[460vh] bg-[#0A0A0A]" style={{ fontFamily: SANS }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden md:h-screen">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.img
            src="/real/aveiro-canal-tarde.jpg"
            alt="Canal de Aveiro ao fim da tarde"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale }}
          />
          <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
          {STAGES.map((s, i) => (
            <Stage key={s.t} p={p} i={i} s={s} />
          ))}
        </motion.div>
        <motion.div className="absolute left-[5vw] right-[5vw] top-[11%] h-[23%] overflow-hidden md:bottom-[9%] md:left-[2vw] md:right-auto md:top-[9%] md:h-auto md:w-[19vw]" style={{ x: leftX }}>
          <img src="/opt/p-sala2.jpg" alt="Sala com tetos trabalhados e janelas altas" className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
        <motion.div className="absolute bottom-[11%] left-[5vw] right-[5vw] h-[23%] overflow-hidden md:bottom-[9%] md:left-auto md:right-[2vw] md:top-[9%] md:h-auto md:w-[19vw]" style={{ x: rightX }}>
          <img src="/opt/p-cozinha.jpg" alt="Cozinha com ilha em mármore e madeira escura" className="h-full w-full object-cover" loading="lazy" />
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
    <section ref={ref} data-scene data-scene-duration="2.2" className="relative h-[320vh] bg-black" style={{ fontFamily: SANS }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden md:h-screen">
        <motion.div className="relative overflow-hidden" style={{ width: w, height: h, borderRadius: radius }}>
          <motion.img
            src="/real/defeito-infiltracao.jpg"
            alt="Teto e parede com infiltração e estuque a cair"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale: imgScale }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
          {/* nota de relatório: o defeito escrito, como o comprador o recebe */}
          <motion.div
            className="absolute right-[6vw] top-[16vh] hidden w-[300px] bg-white px-5 py-4 text-[#0A0A0A] shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:block"
            style={{ opacity: textOpacity, y: textY }}
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">Relatório da casa · Exemplo</p>
            <p className="mt-2 text-[15px] font-medium leading-snug">Infiltração no teto da sala</p>
            <div className="mt-3 flex items-baseline justify-between border-t border-neutral-200 pt-3 text-[13px]">
              <span className="text-neutral-500">Reparação estimada</span>
              <span className="font-medium tabular-nums">2 800 €</span>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-neutral-500">Escrito e enviado ao comprador antes da visita.</p>
          </motion.div>
          <motion.div className="absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] px-5 text-white md:bottom-[12vh] md:px-[6vw]" style={{ opacity: textOpacity, y: textY }}>
            {/* telemóvel: a nota do relatório entra no texto, para não tapar o título */}
            <div className="mb-6 w-full max-w-[320px] bg-white px-4 py-3 text-[#0A0A0A] shadow-[0_14px_40px_rgba(0,0,0,0.35)] md:hidden">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">Relatório da casa · Exemplo</p>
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
              Infiltrações, fissuras, obras por legalizar: o que encontrarmos na casa vai por escrito, com o custo de reparação. Ninguém
              descobre nada na escritura.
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
  { title: "Vender", text: "Diga quanto quer receber. Valor líquido, sem comissão a somar.", meta: "0 € comissão", cta: "Pedir estudo de mercado", img: "/real/aveiro-azulejos.jpg", action: openSeller },
  { title: "Comprar", text: "Casas antes dos portais, com o crédito já simulado.", meta: "Base de compradores", cta: "Ver como funciona", img: "/real/sala-arvores.jpg", href: "/oportunidades" },
  { title: "Fazer as contas", text: "Quanto lhe sobra, de facto, numa venda tradicional?", meta: "Simulador", cta: "Abrir o simulador", img: "/real/apt-sala-mesa.jpg", action: openSim },
];

// ── 5. Três portas: painéis que se abrem (o que está ativo cresce e mostra o texto) ──
export function MonoCards() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white px-5 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <motion.div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10" {...fadeUp()}>
          <div>
            <Eyebrow>Por onde começar</Eyebrow>
            <h2 className="mt-5 font-medium leading-[0.98] tracking-[-0.04em]" style={{ fontSize: "clamp(44px, 6vw, 104px)", color: INK }}>
              Três portas
              <br />
              <span className="text-neutral-400">de entrada.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-neutral-600">
            Quem vende, quem compra e quem ainda está a fazer contas. Escolha a sua.
          </p>
        </motion.div>

        <motion.div className="mt-12 flex flex-col gap-3 md:mt-20 md:h-[78vh] md:max-h-[760px] md:flex-row" {...fadeUp(0.1)}>
          {CARDS.map((c, i) => {
            const on = open === i;
            const body = (
              <>
                <img
                  src={c.img}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${on ? "md:scale-100" : "md:scale-[1.12]"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
                <div className={`absolute inset-0 bg-black/30 transition-opacity duration-700 ${on ? "opacity-0" : "md:opacity-100 opacity-0"}`} />

                <div className="relative flex h-full flex-col justify-between p-6 text-left text-white md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[13px] font-medium tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`bg-white/90 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0A0A0A] backdrop-blur transition-opacity duration-500 ${on ? "opacity-100" : "md:opacity-0"}`}>
                      {c.meta}
                    </span>
                  </div>
                  <div>
                    <h3
                      className={`font-medium leading-[0.95] tracking-[-0.035em] transition-[font-size] duration-700 ${on ? "md:whitespace-nowrap" : "md:max-w-[8ch]"}`}
                      style={{ fontSize: on ? "clamp(36px, 3.8vw, 64px)" : "clamp(28px, 2.2vw, 36px)" }}
                    >
                      {c.title}
                    </h3>
                    <div className={`grid transition-[grid-template-rows,opacity] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0"}`}>
                      <div className="overflow-hidden">
                        <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-white/85 md:text-[17px]">{c.text}</p>
                        <span className="mt-6 inline-flex items-center gap-3 border-b border-white pb-1 text-[13px] font-medium uppercase tracking-[0.16em]">
                          {c.cta}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            );
            const cls = `group relative block aspect-[4/5] w-full overflow-hidden bg-neutral-200 transition-[flex-grow] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] md:aspect-auto md:h-full md:min-w-0 ${
              on ? "md:flex-[2.6]" : "md:flex-[1]"
            }`;
            const hover = { onMouseEnter: () => setOpen(i), onFocus: () => setOpen(i) };
            return c.href ? (
              <Link key={c.title} href={c.href} className={cls} {...hover}>
                {body}
              </Link>
            ) : (
              <button key={c.title} type="button" onClick={c.action} className={cls} {...hover}>
                {body}
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ── 6. Imagem + números (como "Surface area / Energy use…") ──
// Cada número conta até ao valor quando entra no ecrã (um a seguir ao outro).
// "parts": os números a animar (de "from" até "to"); "fmt" monta o texto.
// A comissão faz o contrário: desce dos 11 070 € de uma imobiliária comum até 0 €.
const nfStat = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 });
const STATS = [
  { k: "Prazo para vender", parts: [{ from: 0, to: 60 }], fmt: ([a]) => `${a} dias`, d: "Do estudo de mercado à escritura. Se não vendermos, saímos." },
  { k: "Comissão a somar", parts: [{ from: 11070, to: 0 }], fmt: ([a]) => `${nfStat.format(a)} €`, note: "Numa imobiliária comum: 11\u00a0070\u00a0€", d: "Só ganhamos com o que vendermos acima do valor que nos disser." },
  { k: "Sinal no CPCV", parts: [{ from: 0, to: 5 }, { from: 0, to: 10 }], fmt: ([a, b]) => `${a}–${b} %`, d: "O sinal que o comprador deixa no contrato-promessa." },
  { k: "Acompanhamento", parts: [{ from: 0, to: 3 }], fmt: ([a]) => `${a} ${a === 1 ? "mês" : "meses"}`, d: "Depois da escritura, continuamos consigo nas mudanças e papéis." },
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
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="bg-white px-5 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        {/* imagem presa enquanto os números passam */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[12vh]">
            <motion.div {...fadeUp()}>
              <Eyebrow>Em números</Eyebrow>
              <h2 className="mt-5 font-medium leading-[0.98] tracking-[-0.04em]" style={{ fontSize: "clamp(40px, 4.6vw, 80px)", color: INK }}>
                O que lhe
                <br />
                <span className="text-neutral-400">prometemos.</span>
              </h2>
            </motion.div>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden md:aspect-[4/5] md:max-h-[52vh] md:w-full">
              <motion.img
                src="/real/sala-outono.jpg"
                alt="Sala com grandes janelas e luz de fim de tarde"
                className="absolute inset-x-0 top-[-8%] h-[116%] w-full object-cover"
                style={{ y }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* números grandes, um por linha */}
        <ol className="md:col-span-6 md:col-start-7">
          {STATS.map((s, i) => (
            <motion.li key={s.k} className="relative py-9 md:py-14" {...fadeUp(0.05)}>
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 block h-px origin-left bg-[#0A0A0A]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.2, ease: EASE }}
              />
              <div className="flex items-baseline justify-between gap-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  <span className="mr-3 tabular-nums text-[#0A0A0A]">{String(i + 1).padStart(2, "0")}</span>
                  {s.k}
                </p>
              </div>
              <p className="mt-5 font-medium tracking-[-0.055em] text-[#0A0A0A]" style={{ fontSize: "clamp(64px, 9vw, 150px)", lineHeight: 0.9 }}>
                <StatValue stat={s} delay={0.1} />
              </p>
              {s.note && <p className="mt-4 text-[14px] text-neutral-500">{s.note}</p>}
              {s.d && <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-neutral-600">{s.d}</p>}
            </motion.li>
          ))}
        </ol>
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
    <p ref={ref} className={className} style={style} aria-label={text}>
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
  "Se vendermos pelo seu valor, ganhamos zero. O que conseguirmos acima é a nossa remuneração. Se não vendermos em 60 dias, saímos — e fica com todo o material que produzimos: estudo de mercado, fotografias, renders, plantas e dossier.";

export function MonoQuote() {
  const ref = useRef(null);
  const [typed, setTyped] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(p, [0, 1], [1.15, 1]);
  return (
    <section ref={ref} data-hide-cta className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-black pb-[calc(4rem+env(safe-area-inset-bottom))] md:h-[100vh] md:pb-0" style={{ fontFamily: SANS }}>
      <motion.img
        src="/real/aveiro-canal-dourado.jpg"
        alt="Canal de Aveiro com luz dourada"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ scale }}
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
        <motion.div
          className={`mt-10 flex flex-col items-center justify-center gap-3 md:mt-12 md:flex-row md:gap-4 ${typed ? "" : "pointer-events-none"}`}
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

// ── 8. Perguntas ──
export function MonoFaq() {
  const [open, setOpen] = useState(0);
  const list = faqs.slice(0, 6);
  return (
    <section className="bg-white px-5 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-12">
        <motion.div className="md:col-span-4" {...fadeUp()}>
          <Eyebrow>Perguntas</Eyebrow>
          <h2 className="mt-5 font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(40px, 4.4vw, 72px)", color: INK }}>
            Respostas
            <br />
            sem letra pequena.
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

// ── 9. Rodapé branco ──
const FOOT = [
  {
    t: "Explorar",
    l: [
      { label: "Vender a minha casa", onClick: openSeller },
      { label: "Fazer as contas", onClick: openSim },
      { label: "Comprar casa", href: "/oportunidades" },
      { label: "Perguntas frequentes", href: "/perguntas-frequentes" },
    ],
  },
  {
    t: "Empresa",
    l: [
      { label: "Equipa", href: "/equipe" },
      { label: "Transparência", href: "/depoimentos" },
      { label: "Livro de Reclamações", href: "https://www.livroreclamacoes.pt", external: true },
    ],
  },
  {
    t: "Contacto",
    l: [
      { label: "+351 967 708 397", href: "tel:+351967708397" },
      { label: "WhatsApp", href: "https://wa.me/351967708397", external: true },
      { label: "Região de Aveiro, Portugal" },
    ],
  },
];

export function MonoFooter() {
  return (
    <footer data-hide-cta className="bg-white px-5 pb-10 pt-16 md:px-[5vw] md:pt-20" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px] border-t border-neutral-200 pt-12 md:pt-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <img src="/logo/qamar-logo-dark.png" alt="Qamar Properties" className="h-9 w-auto" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-neutral-500">
              Venda com valor líquido na Região de Aveiro. Diga quanto quer receber; vendemos em 60 dias, sem comissão a somar.
            </p>
          </div>
          {FOOT.map((c) => (
            <div key={c.t} className={c.t === "Contacto" ? "col-span-2 md:col-span-2" : "col-span-1 md:col-span-2"}>
              <p className="text-[13px] font-medium text-[#0A0A0A]">{c.t}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map((l) => (
                  <li key={l.label} className="text-[14px] text-neutral-500">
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
        <div className="mt-14 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-400 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Qamar Properties · Mediação imobiliária · AMI n.º [a preencher]</p>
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
      {/* o processo (túnel) e, logo a seguir, quanto sobrava numa imobiliária comum */}
      <section className="bg-white px-5 pb-20 pt-16">
        <CompactSim />
      </section>
      <MonoStages />
      <MonoGrow />
      <MonoCards />
      <MonoStats />
      <MonoQuote />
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
      <MonoStats />
      <MonoQuote />
      <MonoFaq />
      <MonoFooter />
      <StickyCta />
    </div>
  );
}
