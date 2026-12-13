"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion";
import { SANS } from "./heroes/sans";
import { img as rimg } from "@/lib/img";

// Duas secções da página inicial trazidas do redesenho (melhorias-site):
// 1. A promessa: três frases em serifa presas ao scroll, com barras, notas e fotografia.
// 2. Valorizar: lista numerada do que produzimos, com a imagem presa ao lado.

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
  { k: "Valor", img: "/video/hero-end.jpg", t: "Diga quanto *quer receber.*", d: "Fixamos consigo o valor líquido antes de começar. É esse que recebe na escritura." },
  { k: "Propostas", img: "/casas/sala.jpg", t: "+ de 3 propostas *em 30 dias.*", d: "Estudo de mercado, fotografia, renders e compradores com crédito já simulado." },
  { k: "Comissão", img: "/real/apt-sala-mesa.jpg", t: "Sem comissão *a somar.*", d: "Só ganhamos se vendermos acima do valor que nos disse. Nunca à sua custa." },
];

const PSERIF = "var(--font-serif, 'Cormorant Garamond'), Georgia, serif";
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
      <img {...rimg(item.img)} alt="" className="h-full w-full object-cover" />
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

// passagem entre dois pontos: a fotografia do ponto atual abre até encher o ecrã; já
// quase inteira, a seguinte sobe de baixo como uma cortina, inclinada em 3D e a assentar,
// enquanto a anterior recua e escurece; depois volta a fechar para a caixa
// metade da passagem (abrir ou fechar), em fração do caminho dos três pontos
const OPEN_W = 0.12;
function PromiseOpen({ p, box, at, from, to }) {
  const W = OPEN_W;
  const SWAP = 0.03; // a troca acontece com a fotografia entre ~85% e 100% aberta
  const g = useTransform(p, [at - W, at, at + W], [0, 1, 0]);
  const frame = useFrame(box, g);
  const show = useTransform(p, [at - W, at - W + 0.002, at + W - 0.002, at + W], [0, 1, 1, 0]);
  const m = useTransform(p, [at - SWAP, at + SWAP], [0, 1]);
  const mk = useTransform(m, (v) => smooth(v));
  // fotografia anterior: recua e escurece
  const oldScale = useTransform(mk, [0, 1], [1, 0.9]);
  const oldY = useTransform(mk, [0, 1], ["0%", "-6%"]);
  const shade = useTransform(mk, [0, 1], [0, 0.55]);
  // fotografia seguinte: cortina de baixo para cima, inclinada e a assentar
  const clip = useTransform(mk, (v) => `inset(${(1 - v) * 100}% 0% 0% 0%)`);
  const newScale = useTransform(mk, [0, 1], [1.22, 1]);
  const newRot = useTransform(mk, [0, 1], [14, 0]);
  const newY = useTransform(mk, [0, 1], ["12%", "0%"]);
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[#0A0A0A]" style={{ ...frame, opacity: show }} aria-hidden="true">
      <motion.div className="absolute inset-0" style={{ scale: oldScale, y: oldY }}>
        <img {...rimg(from)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
      </motion.div>
      <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath: clip }}>
        <motion.img
          {...rimg(to)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ scale: newScale, rotateX: newRot, y: newY, transformPerspective: 1100, transformOrigin: "50% 100%" }}
        />
      </motion.div>
    </motion.div>
  );
}

// no fim, a última fotografia abre até encher o ecrã e fica assim até a secção seguinte entrar
function PromiseEnd({ p, box, src }) {
  const g = useTransform(p, [0.8, 0.95], [0, 1]);
  const frame = useFrame(box, g);
  const show = useTransform(p, [0.799, 0.801], [0, 1]);
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" style={{ ...frame, opacity: show }} aria-hidden="true">
      <img {...rimg(src)} alt="" className="h-full w-full object-cover" />
    </motion.div>
  );
}

export function MonoStatement() {
  const ref = useRef(null);
  const boxRef = useRef(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // o scroll da roda chega aos saltos: uma mola leve torna o movimento contínuo
  const p = useSpring(raw, { stiffness: 140, damping: 32, mass: 0.35, restDelta: 0.0005 });
  const n = PROMISE.length;
  const box = useBox(boxRef);
  // os três pontos usam os primeiros 80% do caminho; o resto é a última fotografia a abrir.
  // A primeira frase já chega acesa, por isso o caminho começa logo onde a fotografia
  // começa a crescer (Q0): ao primeiro scroll, a fotografia já está a abrir
  const Q0 = 1 / n - OPEN_W;
  const q = useTransform(p, [0, 0.8], [Q0, 1]);
  return (
    <section ref={ref} className="relative h-[250vh] bg-[#F5F3EE]" style={{ fontFamily: SANS }}>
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
            data-promise-box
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
            {...rimg(m.src, "(min-width: 768px) 50vw, 100vw")}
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
                  {...rimg(m.src, "(min-width: 768px) 50vw, 100vw")}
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
              Fica com todo o material que produzimos: estudo de mercado, fotografias, renders, plantas e dossier.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}


// ── Lista VIP na página inicial: à vista, para as pessoas se inscreverem ──
// Fotografia à esquerda (revela-se de baixo para cima), texto e botão para a inscrição.
export function HomeVip() {
  const E = [0.16, 1, 0.3, 1];
  return (
    <section className="bg-[#F5F3EE] px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:grid-cols-12 md:gap-16">
        <motion.div
          className="md:col-span-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: E }}
        >
          <div className="aspect-[4/3] overflow-hidden">
            <motion.img
              {...rimg("/real/sala-janelas.jpg", "(min-width: 768px) 50vw, 100vw")}
              alt="Sala com janelas grandes"
              loading="lazy"
              className="h-full w-full object-cover"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: E }}
            />
          </div>
        </motion.div>
        <motion.div
          className="md:col-span-5 md:col-start-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: E, delay: 0.15 }}
        >
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            <span className="h-px w-8 bg-neutral-400" />
            Lista VIP
          </p>
          <h2 className="mt-5 leading-[1.02] text-[#0A0A0A]" style={{ fontFamily: PSERIF, fontSize: "clamp(38px, 4.6vw, 76px)" }}>
            Veja as casas <em className="italic">antes de todos.</em>
          </h2>
          <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-neutral-600 md:text-[16px]">
            Deixe o seu contacto e o que procura. Quando entra uma casa assim, enviamos-lha antes de chegar aos portais, com o dossier completo. Sem custos para quem compra.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="/lista-vip#inscricao" className="btn-lux btn-lux--solid-dark btn-lux--block-mobile">
              Entrar na lista VIP
            </a>
            <a href="/lista-vip" className="text-[13px] text-neutral-500 underline underline-offset-4 hover:text-[#0A0A0A]">
              Como funciona
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
