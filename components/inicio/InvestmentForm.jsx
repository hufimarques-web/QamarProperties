"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { NetSimulator, eur } from "./NetSimulator";
import { sendWhatsApp, fmtValue } from "@/lib/contact";

// Formulário de venda / compra: uma pergunta por ecrã, com botões grandes e barra de
// progresso ("Passo 3 de 7"). Só se escreve o valor e, no fim, o nome e o telemóvel.
// Quem vende passa primeiro pelas contas da venda tradicional (passo 1).
// Telemóvel: ocupa o ecrã todo, com área segura do iPhone.

const SERIF = "var(--font-serif), Georgia, serif";
const INK = "#221A16";

const VARIANTS = {
  vendedor: {
    sectionId: "formulario",
    ctaTitle: <>Quanto recebe <br/> na <span className="italic">carteira?</span></>,
    ctaText: "Diga-nos onde fica a casa. Mostramos-lhe o estudo de mercado antes de combinarmos o valor que recebe.",
    ctaButton: "Pedir estudo de mercado",
    eyebrow: "Para quem vende",
    modalTitle: "Peça o estudo de mercado",
    modalText: "Diga-nos como o contactar. Mostramos-lhe o valor a que casas como a sua se vendem de facto, antes de combinarmos o seu valor.",
    panelTitle: <>Venda com <br/> <span className="italic" style={{ color: "#4E3D33CC" }}>valor líquido</span></>,
    bullets: [
      "Estudo de mercado com vendas reais, não com anúncios.",
      "Mais de 3 propostas em 30 dias. Fica com todo o material que produzimos: estudo de mercado, fotografias, renders, plantas e dossier.",
      "Sem comissão a somar: só ganhamos com o que vendermos acima do seu valor.",
    ],
    note: "Exemplo: pede 200.000 €. Na escritura recebe 200.000 €. Se vendermos por esse valor, ganhamos zero. Se vendermos acima, a diferença é a nossa remuneração.",
    noteLabel: "Como funciona",
    noteSub: "Fórmula A · Valor líquido",
    steps: [
      {
        id: "tipo",
        question: "Que imóvel quer vender?",
        options: ["Apartamento", "Moradia", "Outro"],
      },
      {
        id: "situacao",
        question: "Em que situação está a venda?",
        options: ["À venda há mais de 90 dias", "Herança ou partilha", "Divórcio ou separação", "Contrato com agência a terminar", "Ainda não está à venda"],
      },
      {
        id: "zona",
        question: "Onde fica o imóvel?",
        options: ["Aveiro (centro)", "Esgueira / Aradas / Glória e Vera Cruz", "Ílhavo / Gafanhas", "Outra zona da Região de Aveiro"],
      },
      {
        id: "licenca",
        question: "O imóvel tem licença de habitação?",
        subtext: "Trabalhamos casas com licença de habitação até 400.000 €.",
        options: ["Sim", "Não", "Não sei"],
      },
      {
        id: "valor",
        question: "Em volta de que valor procura receber?",
        subtext: "Um valor de referência chega. O estudo de mercado ajuda a confirmá-lo.",
        input: "money",
        placeholder: "Ex.: 200 000",
      },
      {
        id: "contact",
        question: "Para quem é o estudo de mercado?",
        subtext: "Ligamos-lhe para combinar uma visita à casa.",
        isFinal: true,
      },
    ],
    submitLabel: "Pedir estudo de mercado",
    successTitle: <>Quase <br/> pronto.</>,
    successText: "Abrimos o WhatsApp com o seu pedido já escrito: só tem de carregar em enviar. Depois preparamos o estudo de mercado e ligamos-lhe para combinar a visita.",
  },
  comprador: {
    sectionId: "formulario-comprador",
    ctaTitle: <>Entre na base <br/> de <span className="italic">compradores</span></>,
    ctaText: "As casas chegam primeiro a quem já tem o crédito simulado. Diga-nos o que procura e ajudamos com a simulação.",
    ctaButton: "Simular crédito",
    eyebrow: "Para quem compra",
    modalTitle: "Entre na base de compradores",
    modalText: "Ajudamos com a simulação de crédito e enviamos-lhe as casas compatíveis antes de chegarem aos portais.",
    panelTitle: <>A casa <br/> <span className="italic" style={{ color: "#4E3D33CC" }}>como a quer</span></>,
    bullets: [
      "Vê as casas antes de chegarem aos portais.",
      "Renders à escala, orçamento de obra, cenários de crédito e relatório técnico.",
      "Motivos para não comprar, por escrito, em cada casa.",
    ],
    note: "Sem simulação de crédito, não marcamos visita. Assim não se apaixona por uma casa que o banco não financia.",
    noteLabel: "Regra da casa",
    noteSub: "Simulação primeiro",
    steps: [
      {
        id: "tipo",
        question: "Que tipo de casa procura?",
        options: ["Apartamento", "Moradia", "Indiferente"],
      },
      {
        id: "zona",
        question: "Em que zona?",
        options: ["Aveiro (centro)", "Esgueira / Aradas / Glória e Vera Cruz", "Ílhavo / Gafanhas", "Qualquer zona da Região de Aveiro"],
      },
      {
        id: "orcamento",
        question: "Qual o seu orçamento?",
        input: "money",
        placeholder: "Ex.: 250 000",
      },
      {
        id: "capital",
        question: "Quanto tem de capital próprio?",
        subtext: "O banco financia no máximo 100% do menor valor entre o preço e a avaliação.",
        options: ["Menos de 10% do preço", "10% a 20% do preço", "Mais de 20% do preço", "Compro sem crédito"],
      },
      {
        id: "credito",
        question: "Já tem simulação de crédito?",
        options: ["Sim, com aprovação", "Fiz uma simulação", "Ainda não, quero ajuda"],
      },
      {
        id: "contact",
        question: "Como falamos consigo?",
        subtext: "Enviamos-lhe as casas compatíveis antes de irem para os portais.",
        isFinal: true,
      },
    ],
    submitLabel: "Entrar na base",
    successTitle: <>Quase <br/> na base.</>,
    successText: "Abrimos o WhatsApp com o seu pedido já escrito: só tem de carregar em enviar. Depois ajudamos com o crédito e enviamos-lhe as casas compatíveis.",
  },
};


const SANS = "var(--font-sans), system-ui, sans-serif";
const fieldCls =
  "h-16 w-full rounded-none border border-neutral-300 bg-white px-5 text-[20px] text-[#221A16] outline-none transition-colors placeholder:text-neutral-600 focus:border-[#221A16]";
const labelCls = "mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600";

// valor em euros, escrito à mão (só algarismos, com espaços a separar os milhares)
function MoneyInput({ id, value, onChange, placeholder, onEnter }) {
  const digits = String(value || "").replace(/\D/g, "");
  const shown = digits ? Number(digits).toLocaleString("pt-PT").replace(/\./g, " ") : "";
  return (
    <div className="relative">
      <input
        id={id}
        autoFocus
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        className={`${fieldCls} pr-12 tabular-nums`}
        value={shown}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 9))}
        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), onEnter?.())}
      />
      <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[20px] text-neutral-600">€</span>
    </div>
  );
}

// barra de progresso: "Passo 3 de 7" e uma linha que enche
function Progress({ n, total }) {
  return (
    <div style={{ fontFamily: SANS }}>
      <div className="flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.18em] text-neutral-600">
        <span>
          Passo <span className="text-[#221A16]">{n}</span> de {total}
        </span>
        <span className="tabular-nums">{Math.round((n / total) * 100)}%</span>
      </div>
      <div className="mt-3 h-[3px] w-full bg-neutral-200">
        <motion.div
          className="h-full bg-[#221A16]"
          initial={false}
          animate={{ width: `${(n / total) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

function CloseButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Fechar"
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-[#221A16] transition-colors hover:border-[#221A16] ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}

// ── Uma pergunta por ecrã ──
// Botões grandes; ao tocar numa resposta passa sozinho à seguinte.
// Só se escreve o valor (e, no fim, o nome e o telemóvel para o contacto).
function Wizard({ cfg, data, set, isSeller, onEditSim, onClose, onSubmit, submitting }) {
  const questions = cfg.steps.filter((st) => !st.isFinal);
  const contact = cfg.steps.find((st) => st.isFinal);
  const offset = isSeller ? 1 : 0; // quem vende já passou pelas contas (passo 1)
  const total = questions.length + 1 + offset;
  const answered = (q) => (q.input === "money" ? Number(data[q.id] || 0) > 0 : !!data[q.id]);
  const [i, setI] = useState(() => {
    const k = questions.findIndex((q) => !answered(q));
    return k === -1 ? questions.length : k;
  });
  const [dir, setDir] = useState(1);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const go = (to) => {
    setDir(to > i ? 1 : -1);
    setI(to);
  };
  const back = () => (i > 0 ? go(i - 1) : isSeller ? onEditSim() : null);
  const pick = (q, o) => {
    set(q.id)(o);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go(i + 1), 260); // dá tempo de ver a escolha
  };

  const q = questions[i];
  const isContact = i >= questions.length;
  const canBack = i > 0 || isSeller;
  const phoneOk = String(data.phone || "").replace(/\D/g, "").length >= 9;
  const nameOk = String(data.name || "").trim().length >= 2;

  return (
    <div
      className="flex min-h-full flex-col px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] md:min-h-[600px] md:px-12 md:py-10"
      style={{ fontFamily: SANS }}
    >
      <div className="flex items-center gap-5">
        <div className="flex-1">
          <Progress n={i + 1 + offset} total={total} />
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="relative mt-10 flex-1 md:mt-12">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={isContact ? "contact" : q.id}
            custom={dir}
            initial={{ opacity: 0, x: 40 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * dir }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {!isContact ? (
              <>
                <h2 id={`${cfg.sectionId}-title`} style={{ fontFamily: SANS }} className="text-center text-[28px] font-medium leading-[1.08] tracking-[-0.025em] text-[#221A16] md:text-[36px]">
                  {q.question}
                </h2>
                {q.subtext && <p className="mt-3 text-center text-[15px] leading-relaxed text-neutral-600">{q.subtext}</p>}

                {q.input === "money" ? (
                  <div className="mt-8">
                    <MoneyInput
                      id={`${cfg.sectionId}-${q.id}`}
                      value={data[q.id]}
                      onChange={set(q.id)}
                      placeholder={q.placeholder}
                      onEnter={() => answered(q) && go(i + 1)}
                    />
                    {isSeller && data.simulacao ? (
                      <p className="mt-3 text-[13px] leading-snug text-neutral-600">
                        Numa venda tradicional sobravam-lhe cerca de {eur(data.simulacao.liquido)}.
                      </p>
                    ) : null}
                    <button
                      type="button"
                      disabled={!answered(q)}
                      onClick={() => go(i + 1)}
                      className="btn-lux btn-lux--solid-dark btn-lux--no-arrow mt-6 min-h-[60px] w-full disabled:opacity-30"
                    >
                      Continuar
                    </button>
                  </div>
                ) : (
                  <div className="mt-8 grid gap-3" role="radiogroup" aria-label={q.question}>
                    {q.options.map((o) => {
                      const on = data[q.id] === o;
                      return (
                        <button
                          key={o}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => pick(q, o)}
                          className={`flex min-h-[64px] w-full items-center justify-between gap-4 border px-5 py-4 text-left text-[17px] transition-colors ${
                            on ? "border-[#221A16] bg-[#221A16] text-white" : "border-neutral-300 bg-white text-[#221A16] hover:border-[#221A16]"
                          }`}
                        >
                          <span>{o}</span>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={on ? "opacity-100" : "opacity-30"}>
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (nameOk && phoneOk) onSubmit();
                }}
              >
                <h2 id={`${cfg.sectionId}-title`} style={{ fontFamily: SANS }} className="text-center text-[28px] font-medium leading-[1.08] tracking-[-0.025em] text-[#221A16] md:text-[36px]">
                  {contact.question}
                </h2>
                {contact.subtext && <p className="mt-3 text-center text-[15px] leading-relaxed text-neutral-600">{contact.subtext}</p>}
                <div className="mt-8 space-y-5">
                  <div>
                    <label htmlFor={`${cfg.sectionId}-name`} className={labelCls}>
                      Nome
                    </label>
                    <input
                      id={`${cfg.sectionId}-name`}
                      required
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="O seu nome"
                      className={fieldCls}
                      value={data.name || ""}
                      onChange={(e) => set("name")(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${cfg.sectionId}-tel`} className={labelCls}>
                      Telemóvel
                    </label>
                    <div className="flex gap-3">
                      <span className="flex h-16 shrink-0 items-center border border-neutral-300 bg-white px-4 text-[17px] text-[#221A16]">+351</span>
                      <input
                        id={`${cfg.sectionId}-tel`}
                        required
                        type="tel"
                        name="tel"
                        autoComplete="tel-national"
                        inputMode="tel"
                        placeholder="912 345 678"
                        className={fieldCls}
                        value={data.phone || ""}
                        onChange={(e) => set("phone")(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting || !nameOk || !phoneOk}
                  className="btn-lux btn-lux--solid-dark btn-lux--no-arrow mt-7 min-h-[60px] w-full disabled:opacity-30"
                >
                  {submitting ? "A enviar…" : cfg.submitLabel}
                </button>
                <p className="mt-4 text-[13px] leading-relaxed text-neutral-600">
                  Sem compromisso. Ao enviar, aceita a nossa{" "}
                  <a href="#" className="underline underline-offset-2">
                    política de privacidade
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {canBack && (
        <button
          type="button"
          onClick={back}
          className="mt-8 flex items-center gap-2 self-start py-2 text-[14px] text-neutral-600 transition-colors hover:text-[#221A16]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          {i === 0 ? "Voltar às contas" : "Voltar"}
        </button>
      )}
    </div>
  );
}

export function InvestmentForm({ variant = "vendedor", sectionClassName = "", sectionId }) {
  const cfg = VARIANTS[variant] || VARIANTS.vendedor;
  const isSellerVariant = variant !== "comprador";
  const questions = cfg.steps.filter((st) => !st.isFinal);
  const total = questions.length + 1 + (variant === "vendedor" ? 1 : 0);

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [view, setView] = useState("form"); // "form" | "sim"
  const [openId, setOpenId] = useState(0); // recomeça as perguntas a cada abertura
  const scrollRef = useRef(null);
  const isSeller = variant === "vendedor";
  // quem vende passa sempre primeiro pela calculadora da venda tradicional
  const simDone = useRef(false);

  useEffect(() => setMounted(true), []);

  const goTo = (v) => {
    setView(v);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };
  const openWith = (v = "form") => {
    setDone(false);
    setOpenId((n) => n + 1);
    setView(isSeller ? (simDone.current ? v : "sim") : "form");
    setOpen(true);
  };
  const onSimContinue = (res) => {
    simDone.current = true;
    setData((d) => ({ ...d, simulacao: res }));
    goTo("form");
  };

  // abre a partir de qualquer botão do site (com ou sem respostas já escolhidas)
  useEffect(() => {
    const handler = (e) => {
      const { view: wanted, ...detail } = e.detail && typeof e.detail === "object" ? e.detail : {};
      if (detail.simulacao) simDone.current = true;
      setData((d) => ({ ...d, ...detail }));
      openWith(wanted === "sim" ? "sim" : "form");
    };
    window.addEventListener(variant === "vendedor" ? "open-investment-form" : "open-buyer-form", handler);
    return () =>
      window.removeEventListener(variant === "vendedor" ? "open-investment-form" : "open-buyer-form", handler);
  }, [variant]);

  // comprador: /oportunidades?tipo=…&zona=…&orcamento=… abre já preenchido
  useEffect(() => {
    if (variant !== "comprador") return;
    const params = new URLSearchParams(window.location.search);
    const pre = {};
    questions.forEach((q) => {
      const v = params.get(q.id);
      if (v && (q.options ? q.options.includes(v) : true)) pre[q.id] = q.input === "money" ? v.replace(/\D/g, "") : v;
    });
    if (Object.keys(pre).length) {
      setData((d) => ({ ...d, ...pre }));
      setOpen(true);
    }
  }, [variant]); // eslint-disable-line react-hooks/exhaustive-deps

  // bloquear o scroll da página e fechar com Esc
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const set = (k) => (v) => setData((d) => ({ ...d, [k]: v }));

  // Envio: abre o WhatsApp da Qamar com o pedido completo já escrito (ver lib/contact.js).
  const handleSubmit = () => {
    setSubmitting(true);
    const lines = [isSellerVariant ? "Pedido de estudo de mercado (site)" : "Pedido para entrar na base de compradores (site)", ""];
    for (const st of cfg.steps) {
      if (st.isFinal) continue;
      const v = data[st.id];
      if (v !== undefined && v !== "") lines.push(`• ${st.question} ${st.input === "money" ? fmtValue(v) : v}`);
    }
    if (data.simulacao && data.simulacao.liquido) lines.push(`• Simulação (modelo habitual): preço ${fmtValue(Math.round(data.simulacao.preco || 0))}, ficaria com ${fmtValue(Math.round(data.simulacao.liquido))}`);
    lines.push("", `Nome: ${String(data.name || "").trim()}`, `Telemóvel: ${String(data.phone || "").trim()}`);
    if (data.email) lines.push(`Email: ${String(data.email).trim()}`);
    sendWhatsApp(lines.join("\n"));
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 400);
  };

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="form-modal"
          className="fixed inset-0 z-[1100] flex items-center justify-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${cfg.sectionId}-title`}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

          <motion.div
            ref={scrollRef}
            className={`relative h-full w-full overflow-y-auto md:h-auto md:max-h-[92vh] ${
              view === "sim" && !done ? "bg-[#F5F0EA] md:max-w-[1040px]" : "bg-white md:max-w-[620px]"
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {done ? (
              <div className="flex min-h-full flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] md:min-h-0 md:px-12 md:py-10" style={{ fontFamily: SANS }}>
                <div className="flex items-center gap-5">
                  <div className="flex-1">
                    <Progress n={total} total={total} />
                  </div>
                  <CloseButton onClick={() => setOpen(false)} />
                </div>
                <h2 id={`${cfg.sectionId}-title`} style={{ fontFamily: SANS }} className="mt-12 text-center text-[36px] font-medium leading-[1.02] tracking-[-0.03em] text-[#221A16]">
                  Pedido recebido.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-center text-[16px] leading-relaxed text-neutral-600">{cfg.successText}</p>
                <button type="button" onClick={() => setOpen(false)} className="btn-lux btn-lux--solid-dark mt-10 w-full">
                  Voltar ao site
                </button>
              </div>
            ) : view === "sim" ? (
              <div className="relative px-6 pt-[max(1.5rem,env(safe-area-inset-top))] md:px-14 md:py-14">
                <div className="mb-8 flex items-center gap-5">
                  <div className="flex-1">
                    <Progress n={1} total={total} />
                  </div>
                  <CloseButton onClick={() => setOpen(false)} />
                </div>
                <NetSimulator
                  idPrefix={`${cfg.sectionId}-sim`}
                  eyebrow="As contas com o modelo habitual"
                  initial={data.simulacao ? { ...data.simulacao } : undefined}
                  onContinue={onSimContinue}
                />
                <div className="h-6 md:hidden" />
              </div>
            ) : (
              <Wizard
                key={openId}
                cfg={cfg}
                data={data}
                set={set}
                isSeller={isSeller}
                onEditSim={() => goTo("sim")}
                onClose={() => setOpen(false)}
                onSubmit={handleSubmit}
                submitting={submitting}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id={sectionId || cfg.sectionId}
      className={`relative flex min-h-[80svh] flex-col items-center justify-center bg-[#E8DFD6] px-6 py-24 text-center md:min-h-screen ${sectionClassName}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-w-3xl flex-col items-center"
      >
        <p className="font-body text-[11px] font-medium uppercase tracking-[0.3em] text-[#4E3D33]">{cfg.eyebrow}</p>
        <h2
          className="mt-6 font-light leading-[0.98] tracking-tight text-[#221A16]"
          style={{ fontFamily: SERIF, fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
        >
          {cfg.ctaTitle}
        </h2>
        <p className="mt-6 max-w-xl font-body text-[16px] font-light leading-relaxed text-[#4E3D33] md:text-lg">
          {cfg.ctaText}
        </p>
        <div className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <button type="button" onClick={() => openWith("form")} className="btn-lux btn-lux--solid-dark btn-lux--block-mobile">
            {cfg.ctaButton}
          </button>
          {isSeller && (
            <button type="button" onClick={() => openWith("sim")} className="btn-lux btn-lux--ghost-dark btn-lux--block-mobile">
              Fazer as contas
            </button>
          )}
        </div>
      </motion.div>

      {mounted && createPortal(modal, document.body)}
    </section>
  );
}
