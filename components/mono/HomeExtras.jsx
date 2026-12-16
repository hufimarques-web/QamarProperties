"use client";

import { Pin } from "./Pin";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SANS } from "./heroes/sans";
import { img as rimg } from "@/lib/img";

// Duas secções da página inicial trazidas do redesenho (melhorias-site):
// 1. A promessa: três frases em serifa, cada uma com a sua fotografia (scroll livre).
// 2. Valorizar: lista numerada do que produzimos, com a imagem presa ao lado.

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
    <p className={`text-[11px] font-medium uppercase tracking-[0.2em] ${light ? "text-white/60" : "text-neutral-500"}`}>
      {children}
    </p>
  );
}

// ── 1. A promessa: três frases, com scroll livre (igual ao resto do site) ──
// Sem prender o ecrã nem molas: cada promessa entra quando chega ao ecrã (texto sobe,
// a fotografia abre de baixo para cima), uma de cada vez.
const PROMISE = [
  { k: "Valor", demo: "valor", img: "/real/etapa-estudo.jpg", alt: "Duas pessoas a verem um estudo com gráficos e uma calculadora em cima da mesa", t: "Diga quanto *quer receber.*", d: "Fixamos consigo o valor líquido antes de começar. É esse que recebe na escritura." },
  { k: "Propostas", demo: "propostas", img: "/pessoas/casal-cozinha.jpg", alt: "Casal jovem a brindar na cozinha", t: "+ de 3 propostas *em 30 dias.*", d: "Preparamos a casa e trazemos compradores com o crédito já simulado. Quem decide é sempre o proprietário." },
  { k: "Comissão", demo: "comissao", img: "/pessoas/chave-porta.jpg", alt: "Mão a segurar as chaves de casa, com a porta aberta atrás", t: "Sem comissão *a somar.*", d: "Só ganhamos se vendermos acima do valor que nos disse. Nunca à sua custa." },
];

// O que cada promessa quer dizer, mostrado em cima da fotografia (valores de exemplo)
const Check = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="#221A16" />
    <path d="M4.6 8.2l2.2 2.3 4.4-4.8" stroke="#F5F0EA" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
function PromiseDemo({ kind }) {
  const row = "flex items-center justify-between gap-4 py-[7px] text-[13px] leading-tight md:py-2.5 md:text-[15px]";
  const val = "font-medium tabular-nums text-[#221A16]";
  const title = { valor: "O seu valor", propostas: "Propostas recebidas", comissao: "Venda de 200\u00a0000\u00a0€" }[kind];
  return (
    <div className="absolute inset-x-3 bottom-3 rounded-[16px] bg-[#FBF8F4]/95 px-4 py-3 text-[#4E3D33] shadow-[0_18px_40px_-18px_rgba(34,26,22,0.6)] backdrop-blur md:inset-x-auto md:bottom-6 md:left-6 md:w-[330px] md:rounded-[20px] md:p-5">
      <p className="flex items-center justify-between gap-3 text-[12px] font-medium text-[#221A16] md:text-[13px]">
        {title}
        <span className="text-[11px] font-normal text-[#6B584B]">Exemplo</span>
      </p>
      <div className="mt-1.5 divide-y divide-[#E2D6CA]">
        {kind === "valor" && (
          <>
            <p className={row}><span>Disse-nos</span><span className={val}>200&nbsp;000&nbsp;€</span></p>
            <p className={row}><span className="flex items-center gap-2"><Check />Recebe</span><span className={val}>200&nbsp;000&nbsp;€</span></p>
          </>
        )}
        {kind === "propostas" &&
          [["A", "212"], ["B", "221"], ["C", "218"], ["D", "209"]].map(([k, v]) => (
            <p key={k} className={`${row} !py-[5px] md:!py-2`}><span className="flex items-center gap-2"><Check />Crédito simulado</span><span className={val}>{v}&nbsp;000&nbsp;€</span></p>
          ))}
        {kind === "comissao" && (
          <>
            <p className={row}><span>Habitual, 5% + IVA</span><span className="tabular-nums line-through">12&nbsp;300&nbsp;€</span></p>
            <p className={row}><span className="flex items-center gap-2"><Check />Qamar</span><span className={val}>0&nbsp;€</span></p>
          </>
        )}
      </div>
    </div>
  );
}

const PSERIF = "var(--font-serif, 'Cormorant Garamond'), Georgia, serif";
// "Diga quanto *quer receber.*" → a parte entre * em itálico
const Title = ({ t }) => {
  const [a, b = ""] = t.split("*");
  return (
    <>
      {a}
      {b && <em className="italic">{b}</em>}
    </>
  );
};

function PromiseRow({ item, i }) {
  return (
    <li className="grid grid-cols-1 content-start gap-5 rounded-[24px] border border-[#E8DFD6] bg-white/70 p-3 pb-6 max-md:shadow-[0_24px_60px_-44px_rgba(34,26,22,0.5)] md:grid-cols-12 md:items-center md:gap-10 md:rounded-none md:border-0 md:border-t md:bg-transparent md:p-0 md:py-24">
      <div className="q3d-lift px-2 md:col-span-6 md:px-0">
        <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          <span className="tabular-nums text-[#93664C]">{String(i + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-[#D6C8BB]" />
          <span>{item.k}</span>
        </div>
        <h3 className="mt-3 max-w-[13ch] leading-[1.02] text-[#221A16] md:mt-6" style={{ fontFamily: PSERIF, fontWeight: 400, fontSize: "clamp(32px, 5.4vw, 96px)" }}>
          <Title t={item.t} />
        </h3>
        <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-[#4E3D33] md:mt-8 md:text-[17px]">{item.d}</p>
      </div>
      {/* fotografia com a promessa explicada em cima, em números de exemplo */}
      <div className="q3d-media relative order-first h-[38svh] max-h-[340px] overflow-hidden rounded-[18px] bg-[#E8DFD6] md:order-none md:col-span-6 md:aspect-[4/3] md:h-auto md:max-h-none md:rounded-[var(--q-r-lg)] md:shadow-[0_30px_80px_-40px_rgba(34,26,22,0.45)]">
        <img {...rimg(item.img, "(min-width: 768px) 48vw, 80vw")} alt={item.alt} loading="lazy" className="q3d-media-img h-full w-full object-cover object-top md:object-center" />
        <PromiseDemo kind={item.demo} />
      </div>
    </li>
  );
}

export function MonoStatement() {
  return (
    <section className="bg-[#F5F0EA] md:px-[5vw] md:pt-28" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1400px]">
        <Pin
          as="ol"
          className="md:mt-12 md:block"
          head={
            <Eyebrow>A nossa promessa</Eyebrow>
          }
        >
          {PROMISE.map((item, i) => (
            <PromiseRow key={item.k} item={item} i={i} />
          ))}
        </Pin>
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
  { t: "Plantas", d: "Áreas certas e alternativas de layout, para o comprador imaginar a vida lá dentro.", src: "/real/feito-plantas.jpg", alt: "Planta de uma casa com régua, caneta e óculos em cima" },
  { t: "Orçamento de obra", d: "Quanto custa cada melhoria, com valores de empreiteiro. Sem surpresas depois da escritura.", src: "/real/feito-obra.jpg", alt: "Plantas da obra com nível e capacete, vistas de cima" },
  { t: "Dossier da casa", d: "Documentos, certificados e relatório técnico num só sítio, prontos para o banco.", src: "/real/feito-dossier.jpg", alt: "Pasta de documentos da casa com óculos e caneta" },
];

function MadeRow({ m, i, active, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const on = active === i;
  return (
    <li ref={ref} className="rounded-[24px] border border-[#E8DFD6] bg-white/70 p-3 pb-6 md:flex md:min-h-[68vh] md:flex-col md:justify-center md:rounded-none md:border-0 md:border-t md:border-neutral-200 md:bg-transparent md:p-0 md:py-12">
      {/* telemóvel: cada linha com a sua imagem */}
      {/* a caixa de fora (sem recorte) é que deteta a entrada no ecrã; a de dentro abre de baixo para cima */}
      <div className="mb-5 aspect-[4/3] overflow-hidden rounded-[18px] bg-[#E8DFD6] md:hidden">
        <img
          {...rimg(m.src, "(min-width: 768px) 50vw, 100vw")}
          alt={m.alt}
          loading="lazy"
          className="q3d-media-img h-full w-full object-cover"
        />
      </div>
      <motion.div
        className="flex items-baseline gap-4 px-2 md:gap-10 md:px-0"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      >
        <span className={`w-7 shrink-0 text-[13px] md:w-10 tabular-nums transition-colors duration-500 md:text-[14px] ${on ? "text-[#221A16]" : "text-neutral-400"}`}>
          {String(i + 1).padStart(2, "0")}
        </span>
        <div>
          <h3
            className={`font-medium leading-[1.02] tracking-[-0.035em] transition-colors duration-500 ${on ? "text-[#221A16]" : "text-[#221A16] md:text-neutral-300"}`}
            style={{ fontSize: "clamp(26px, 3.6vw, 58px)" }}
          >
            {m.t}
          </h3>
          <p
            className={`mt-3 max-w-[46ch] text-[15px] leading-relaxed text-neutral-600 md:mt-4 transition-opacity duration-500 md:text-[16px] ${on ? "md:opacity-100" : "md:opacity-0"}`}
          >
            {m.d}
          </p>
        </div>
      </motion.div>
    </li>
  );
}

// ── Telemóvel: a secção fica presa ao ecrã e o scroll para baixo puxa os cartões para o lado ──
function MadeMobile() {
  return (
    <div className="md:hidden">
      <Pin
        as="ol"
        head={
          <>
            <Eyebrow>Valorizar · Tudo por nossa conta</Eyebrow>
            <h2 className="mt-3 font-medium leading-[1] tracking-[-0.04em]" style={{ fontSize: 33, color: INK }}>
              Mostramos a casa
              <br />
              <span className="text-[#8A7566]">como pode ficar.</span>
            </h2>
          </>
        }
      >
        {MADE.map((m, i) => (
          <li key={m.t} className="rounded-[24px] border border-[#E8DFD6] bg-white/75 p-3 pb-5 shadow-[0_24px_60px_-44px_rgba(34,26,22,0.5)]">
            <div className="aspect-[4/3] max-h-[34svh] w-full overflow-hidden rounded-[18px] bg-[#E8DFD6]">
              <img {...rimg(m.src, "80vw")} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 flex items-baseline gap-3 px-2">
              <span className="text-[13px] tabular-nums text-[#93664C]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-medium leading-[1.05] tracking-[-0.03em] text-[#221A16]" style={{ fontSize: 24 }}>
                  {m.t}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-neutral-600">{m.d}</p>
              </div>
            </div>
          </li>
        ))}
      </Pin>
    </div>
  );
}

export function MonoGallery() {
  const [active, setActive] = useState(0);
  const onActive = React.useCallback((i) => setActive(i), []);
  return (
    <section className="bg-leite md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <MadeMobile />
      <div className="mx-auto hidden max-w-[1400px] md:block">
        <motion.div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10" {...fadeUp()}>
          <div className="md:col-span-7">
            <Eyebrow>Valorizar · Tudo por nossa conta</Eyebrow>
            <h2 className="mt-5 font-medium leading-[0.98] tracking-[-0.04em]" style={{ fontSize: "clamp(33px, 6vw, 104px)", color: INK }}>
              Mostramos a casa
              <br />
              <span className="text-neutral-400">como pode ficar.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-neutral-600 md:col-span-4 md:col-start-9">
            O comprador vê o potencial da casa antes da visita. Cinco peças que produzimos para cada casa.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 md:mt-24 md:grid-cols-12 md:gap-10">
          {/* imagem presa: revela-se de baixo para cima a cada linha */}
          <div className="hidden md:col-span-6 md:block">
            <div className="q-round-lg sticky top-[14vh] aspect-[4/5] max-h-[72vh] w-full overflow-hidden bg-[#F5F0EA]">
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
              <div className="absolute bottom-0 left-0 z-10 flex items-center gap-3 bg-white px-4 py-3 text-[12px] font-medium tabular-nums text-[#221A16]">
                <span>{String(active + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-neutral-300" />
                <span className="text-neutral-400">{String(MADE.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>

          <div className="min-w-0 md:col-span-6 md:pb-[20vh]">
            <ol>
              {MADE.map((m, i) => (
                <MadeRow key={m.t} m={m} i={i} active={active} onActive={onActive} />
              ))}
              <li className="border-t border-neutral-200 pt-8 text-[14px] leading-relaxed text-neutral-500">
                Fica com todo o material que produzimos: estudo de mercado, fotografias, renders, plantas e dossier.
              </li>
            </ol>
          </div>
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
    <section className="bg-[#F5F0EA] px-4 py-20 md:px-[5vw] md:py-32" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:grid-cols-12 md:gap-16">
        <motion.div
          className="md:col-span-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: E }}
        >
          <div className="q3d-media q-round-lg aspect-[4/3] overflow-hidden">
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
          <h2 className="mt-5 leading-[1.02] text-[#221A16]" style={{ fontFamily: PSERIF, fontSize: "clamp(38px, 4.6vw, 76px)" }}>
            Veja as casas <em className="italic">antes de todos.</em>
          </h2>
          <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-neutral-600 md:text-[16px]">
            Deixe o seu contacto e o que procura. Quando entra uma casa assim, enviamos-lha antes de chegar aos portais, com o dossier completo. Sem custos para quem compra.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="/lista-vip#inscricao" className="btn-lux btn-lux--rose btn-lux--block-mobile">
              Entrar na lista VIP
            </a>
            <a href="/lista-vip" className="text-[13px] text-neutral-500 underline underline-offset-4 hover:text-[#221A16]">
              Como funciona
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
