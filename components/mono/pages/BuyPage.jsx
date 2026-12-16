"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MonoPage, Section, SectionHead, ValueCards, StepsWithImage, StatsRow, DarkCta, FaqList, Btn, Eyebrow, Title, Lead,
  Serif, WordReveal, ExpandImage, HorizontalScroll, EditorialHero, ArchImage, Columns, fadeUp, openBuyer, EASE,
} from "../MonoKit";
import { SANS } from "../MonoHero";
import { CreditSimulator } from "../CreditSimulator";
import { img as rimg } from "@/lib/img";

// /oportunidades — para quem compra.
// Estrutura inspirada na Compass (Private Exclusives) e na Opendoor:
// topo com o primeiro passo do formulário → 3 cartões de valor → o que é a base →
// como funciona (passos com imagem presa) → custos em números → falar com uma pessoa →
// chamada final → perguntas.

const TIPOS = ["Apartamento", "Moradia", "Indiferente"];
const ZONAS = ["Aveiro (centro)", "Esgueira / Aradas / Glória e Vera Cruz", "Ílhavo / Gafanhas", "Qualquer zona da Região de Aveiro"];

// Antes do mercado: o caminho de uma casa que entra na Qamar
const OFF_MARKET = [
  { meta: "1 · Entra na Qamar", title: "A casa fica pronta para vender.", text: "Estudo de mercado, relatório da casa, orçamentos de obra e dossier. Ainda não está em lado nenhum." },
  { meta: "2 · Base de compradores", title: "Só quem está na base a vê.", text: "Recebe-a com preço, dossier e o crédito já simulado. Pode visitar e propor antes de a casa ser anunciada." },
  { meta: "3 · Portais", title: "Só vai para os portais se não vender.", text: "Aí passa a concorrer com todo o mercado. Muitas casas nunca chegam a esta fase." },
];
const BASE_VS_PORTAL = [
  { k: "Quem a vê", base: "Só os compradores da base", portal: "Todo o mercado, ao mesmo tempo" },
  { k: "Concorrência", base: "Poucos interessados", portal: "Dezenas de visitas e propostas" },
  { k: "Preço", base: "Melhor: sem disputa a fazer subir o preço", portal: "Propostas acima do pedido" },
  { k: "Custos da venda", base: "Sem portais, anúncios nem meses à espera", portal: "Anúncios, visitas e meses parada, pagos no preço" },
  { k: "Tempo para decidir", base: "Com o dossier e o crédito à frente", portal: "À pressa, antes que outro compre" },
];

const VALUES = [
  { title: "Antes dos portais.", text: "Cada casa que vendemos vai primeiro para a base de compradores. Só depois chega ao Idealista e aos outros portais." },
  { title: "Crédito primeiro.", text: "Sabe quanto pode comprar antes de visitar. Sem simulação, não há visita: não se apaixona por uma casa que o banco não financia." },
  { title: "Tudo por escrito.", text: "Renders, orçamento de obra, cenários de crédito, relatório técnico e os motivos para não comprar." },
];

const DEALS = [
  { title: "Apartamentos", zone: "Aveiro centro", type: "T1 a T3", image: "/real/apt-quarto-2.jpg" },
  { title: "Moradias", zone: "Esgueira / Aradas / Glória e Vera Cruz", type: "T2 a T4", image: "/casas/fachada-moradias.webp" },
  { title: "Apartamentos e moradias", zone: "Ílhavo / Gafanhas", type: "Até 400.000 €", image: "/real/costa-nova.jpg" },
];

const STEPS = [
  {
    label: "Crédito primeiro",
    title: "Sabe quanto pode comprar antes de visitar.",
    text: "Simulamos o seu crédito como o banco o vai analisar: taxa de esforço máxima de 50%, testada com subida de juros, e financiamento até 100%. Vê o dinheiro de que precisa até à escritura, a prestação e a reserva que lhe sobra. Os casos mais apertados são confirmados pelo nosso intermediário de crédito parceiro.",
    image: "/real/aveiro-azulejos.jpg",
    alt: "Fachada de azulejos em Aveiro",
  },
  {
    label: "Base de compradores",
    title: "Recebe as casas compatíveis primeiro.",
    text: "Quando entra uma casa que encaixa no que procura e no que pode pagar, recebe-a antes de ir para os portais. Fotos reais, relatório da casa e documentos, antes de mais ninguém.",
    image: "/pessoas/casal-sofa.jpg",
    alt: "Casal a rir no sofá de casa",
  },
  {
    label: "Dossier da casa",
    title: "A casa como a quer, com números reais.",
    text: "Depois da visita, e com interesse claro, preparamos o dossier: relatório da casa, orçamento de obra com âmbito e prazo, cenários de crédito, relatório técnico e documentos do condomínio.",
    image: "/real/apt-quarto.jpg",
    alt: "Quarto de um apartamento renovado",
  },
  {
    label: "Proposta e CPCV",
    title: "Propostas com data e validade.",
    text: "Com 5 ou mais interessados, abrimos uma janela de propostas com data limite. Cada proposta fica registada com data e validade. O CPCV leva condição de crédito aprovado: se o crédito falhar, o sinal é devolvido.",
    image: "/opt/m-vender.jpg",
    alt: "Assinatura de um contrato sobre a secretária",
  },
];

const NUMBERS = [
  { v: "0 €", k: "O que paga à Qamar. Somos pagos pelo vendedor." },
  { v: "100 %", k: "Financiamento máximo do banco, sobre o menor valor entre preço e avaliação." },
  { v: "50 %", k: "Taxa de esforço máxima, testada com subida de juros." },
  { v: "3 meses", k: "De acompanhamento depois da escritura." },
];

const FAQS = [
  { q: "Pago alguma coisa à Qamar?", a: "Não. Somos pagos pelo vendedor, e dizemos-lho desde o início. A simulação de crédito, o relatório da casa e o dossier não têm custo para si." },
  { q: "Porque pedem a simulação de crédito antes da visita?", a: "Porque o banco não financia pelo preço anunciado. Avalia pelo valor de transação e empresta, no máximo, 100% do menor valor entre o preço e a avaliação. Assim sabe, antes de se apaixonar por uma casa, quanto dinheiro precisa até à escritura e qual será a prestação." },
  { q: "Como entro na base de compradores?", a: "Diga-nos o que procura, em que zona e com que orçamento. Ajudamos com a simulação de crédito e, quando entra uma casa compatível, enviamos-lha antes de ir para os portais." },
  { q: "E se o banco avaliar a casa abaixo do preço?", a: "Os cenários de crédito mostram, antes do CPCV, quanto capital extra precisaria com a avaliação a 100, 95, 90 e 85%. E o CPCV leva condição de crédito aprovado até uma data: se o crédito falhar, o sinal é devolvido." },
  { q: "O orçamento de obra obriga-me a fazer a obra convosco?", a: "Não. Pode adjudicá-lo ou usá-lo só como referência para decidir." },
];

// passa a simulação para o formulário de comprador, já preenchido
function enterWithSim(v, r) {
  const preco = v.preco || 0;
  const orcamento = String(Math.round(preco));
  const share = preco ? r.entradaReal / preco : 0;
  const capital = share < 0.1 ? "Menos de 10% do preço" : share <= 0.2 ? "10% a 20% do preço" : "Mais de 20% do preço";
  window.dispatchEvent(new CustomEvent("open-buyer-form", { detail: { orcamento, capital, credito: "Fiz uma simulação" } }));
}

function OptionChip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`h-11 min-w-0 border px-0.5 text-[clamp(11px,3.3vw,14px)] md:px-3 transition-colors ${active ? "border-[#221A16] bg-[#221A16] text-white" : "border-neutral-300 bg-white text-[#221A16] hover:border-[#221A16]"}`}
    >
      {children}
    </button>
  );
}

// Primeiro passo do formulário de comprador, já no topo (Compass põe o formulário no topo)
function BuyerStart() {
  const [tipo, setTipo] = useState("");
  const [zona, setZona] = useState("");
  const [orcamento, setOrcamento] = useState("");
  const go = () => {
    const detail = {};
    if (tipo) detail.tipo = tipo;
    if (zona) detail.zona = zona;
    if (orcamento) detail.orcamento = orcamento;
    window.dispatchEvent(new CustomEvent("open-buyer-form", { detail }));
  };
  return (
    <div className="bg-white p-6 md:p-9">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">Passo 1 de 2 · Sem compromisso</p>
      <p className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-[#221A16]">O que procura?</p>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {TIPOS.map((t) => (
          <OptionChip key={t} active={tipo === t} onClick={() => setTipo(tipo === t ? "" : t)}>{t}</OptionChip>
        ))}
      </div>
      <label htmlFor="buyer-zona" className="mt-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">Zona</label>
      <select
        id="buyer-zona"
        value={zona}
        onChange={(e) => setZona(e.target.value)}
        className={`mt-2 h-11 w-full border border-neutral-300 bg-white px-3 text-[14px] outline-none focus:border-[#221A16] ${zona ? "text-[#221A16]" : "text-neutral-500"}`}
      >
        <option value="">Escolher</option>
        {ZONAS.map((z) => <option key={z} value={z} className="text-[#221A16]">{z}</option>)}
      </select>
      <label htmlFor="buyer-orcamento" className="mt-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">Orçamento</label>
      <div className="relative mt-2">
        <input
          id="buyer-orcamento"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Ex.: 250 000"
          className="h-11 w-full border border-neutral-300 bg-white px-3 pr-9 text-[14px] tabular-nums text-[#221A16] outline-none placeholder:text-neutral-500 focus:border-[#221A16]"
          value={orcamento ? orcamento.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : ""}
          onChange={(e) => setOrcamento(e.target.value.replace(/\D/g, "").slice(0, 9))}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">€</span>
      </div>
      <button type="button" onClick={go} className="btn-lux btn-lux--solid-dark mt-6 w-full">Continuar</button>
      <p className="mt-3 text-center text-[12px] text-neutral-600">A si não cobramos nada.</p>
    </div>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="1.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function BuyPage() {
  return (
    <MonoPage buyer>
      {/* 1. Topo editorial: título em serifa sobre um retrato em arco (ERA Residence) */}
      <EditorialHero
        label="Para quem compra"
        lines={["A casa antes", "dos portais."]}
        text="Muitas das casas que vendemos na Região de Aveiro nunca chegam aos portais: ficam com quem está na base de compradores, antes do mercado e a um preço melhor, porque a venda não gasta tempo nem dinheiro. Cada uma com relatório da casa, orçamento de obra, cenários de crédito e os motivos para não comprar, por escrito."
        image="/real/apt-quarto-janela.jpg"
        imageAlt="Quarto com janela grande"
      >
        <Btn href="#simulador">Simular crédito</Btn>
        <Btn href="#comecar" variant="ghost-dark">Começar aqui</Btn>
      </EditorialHero>

      {/* Moldura ameixa que se abre até ao ecrã inteiro (ERA Residence) */}
      <ExpandImage
        src="/real/aveiro-moliceiro.jpg"
        alt="Moliceiro no canal de Aveiro, frente às fachadas"
        title={<>Antes dos<br />portais</>}
        caption={
          <p className="max-w-3xl font-medium leading-[1.08] tracking-[-0.025em]" style={{ fontSize: "clamp(38px, 5vw, 88px)" }}>
            Primeiro na base. Só depois nos portais.
          </p>
        }
      />

      {/* Antes do mercado: muitas casas vendem-se na base e nunca chegam aos portais */}
      <Section id="antes-do-mercado">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
          <motion.div className="md:col-span-7" {...fadeUp()}>
            <Eyebrow>Antes do mercado</Eyebrow>
            <Title className="mt-6">Muitas casas nunca chegam aos portais.</Title>
          </motion.div>
          <motion.div className="md:col-span-5 md:pt-12" {...fadeUp(0.1)}>
            <Lead>
              Quando uma casa entra na Qamar, mostramo-la primeiro a quem está na base de compradores. Se encaixar no que procura e no que
              pode pagar, compra-a antes de ir para o Idealista e para os outros portais, sem disputa com dezenas de interessados. E a um
              preço melhor: vendida na base, a casa não gasta tempo nem dinheiro em portais, anúncios, meses de visitas e casa parada, e
              essa poupança fica no preço.
            </Lead>
          </motion.div>
        </div>

        <Columns items={OFF_MARKET} />

        {/* telemóvel: comparação em lista */}
        <motion.div className="mt-14 divide-y divide-neutral-200 border-y border-neutral-200 md:hidden" {...fadeUp()}>
          {BASE_VS_PORTAL.map((r) => (
            <div key={r.k} className="py-5">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-neutral-600">{r.k}</p>
              <p className="mt-2 text-[15px] font-medium text-[#221A16]">Na base: {r.base}</p>
              <p className="mt-1 text-[14px] text-neutral-500">Nos portais: {r.portal}</p>
            </div>
          ))}
        </motion.div>

        <motion.div className="mt-24 hidden md:block" {...fadeUp()}>
          <table className="w-full text-left text-[15px]">
            <thead>
              <tr className="border-b border-neutral-300 text-[12px] uppercase tracking-[0.18em] text-neutral-600">
                <th className="w-[28%] py-4 font-medium"></th>
                <th className="w-[36%] py-4 font-medium text-[#221A16]">Na base de compradores</th>
                <th className="w-[36%] py-4 font-medium">Nos portais</th>
              </tr>
            </thead>
            <tbody>
              {BASE_VS_PORTAL.map((r) => (
                <tr key={r.k} className="border-b border-neutral-200">
                  <td className="py-5 pr-4 text-neutral-500">{r.k}</td>
                  <td className="py-5 pr-4 font-medium text-[#221A16]">{r.base}</td>
                  <td className="py-5 text-neutral-500">{r.portal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Btn href="#comecar">Entrar na base de compradores</Btn>
          <Btn href="#simulador" variant="ghost-dark">Simular crédito</Btn>
        </div>
      </Section>

      {/* Simulador de crédito completo */}
      <Section id="simulador" tone="grey">
        <SectionHead
          eyebrow="Simulador de crédito"
          title={<>Quanto pode comprar, ao euro.</>}
          text="Prestação, TAEG, impostos, seguros e o dinheiro de que precisa até à escritura. Com as regras que o banco vai usar."
        />
        <div className="mt-12 md:mt-16">
          <CreditSimulator onContinue={enterWithSim} />
        </div>
      </Section>

      {/* Primeiro passo do formulário (Compass põe o formulário logo no início) */}
      <Section id="comecar">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center md:gap-10">
          <motion.div className="md:col-span-6" {...fadeUp()}>
            <Eyebrow n="01">Começar</Eyebrow>
            <Title className="mt-6">Diga-nos o que procura.</Title>
            <Lead className="mt-6 max-w-md">Tipo de casa, zona e orçamento. No passo seguinte ajudamos com a simulação de crédito. A si não cobramos nada.</Lead>
          </motion.div>
          <motion.div className="md:col-span-5 md:col-start-8" {...fadeUp(0.1)}>
            <BuyerStart />
          </motion.div>
        </div>
      </Section>

      {/* 2. Frase que se acende + três cartões de valor */}
      <Section tone="grey">
        <Eyebrow n="02">Porquê comprar connosco</Eyebrow>
        <WordReveal
          className="mt-8 max-w-5xl"
          text="Três compromissos com quem compra: mostrar-lhe a casa antes dos portais, simular o crédito antes da visita e pôr por escrito os motivos para não comprar."
        />
        <ValueCards items={VALUES} />
      </Section>

      {/* 3. O que está na base: galeria horizontal presa (Privalia) */}
      <HorizontalScroll
        head={
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow n="03">Base de compradores</Eyebrow>
              <Title className="mt-5">O que está na base agora.</Title>
            </div>
            <p className="max-w-sm text-[16px] leading-relaxed text-neutral-600">
              Preço e morada só depois da simulação de crédito. Cada casa vem com relatório técnico, orçamento de obra e documentos.
            </p>
          </div>
        }
      >
        {[...DEALS, { title: "A sua próxima casa", zone: "Diga-nos o que procura", type: "Entrar na base", image: "/pessoas/chave-porta.jpg", open: true }].map((d) => (
          <button key={d.title} type="button" onClick={openBuyer} className="group w-[70vw] shrink-0 text-left md:w-[24vw]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-neutral-100">
              <img
                {...rimg(d.image)}
                alt=""
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${d.open ? "" : "scale-110 blur-[10px]"}`}
              />
              <div className={`absolute inset-0 ${d.open ? "bg-black/20" : "bg-black/25"}`} />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-[11px] font-medium uppercase tracking-[0.08em] text-white md:tracking-[0.2em]">
                {d.open ? "Entrar na base →" : <><Lock /> Disponível após simulação</>}
              </div>
            </div>
            <div className="mt-5 flex flex-col items-start justify-between gap-1 md:flex-row md:gap-6">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-neutral-600">{d.zone}</p>
                <h3 className="mt-2 text-[28px] font-medium leading-[1.08] tracking-[-0.025em] text-[#221A16]">{d.title}</h3>
              </div>
              <p className="shrink-0 text-[15px] md:pt-6 font-medium text-[#221A16]">{d.type}</p>
            </div>
          </button>
        ))}
      </HorizontalScroll>

      {/* 4. Como funciona: passos com a imagem presa ao lado */}
      <Section>
        <SectionHead n="04" eyebrow="Como funciona" title={<>Da simulação à escritura.</>} />
        <StepsWithImage items={STEPS} cta={<Btn href="#simulador">Simular crédito</Btn>} />
      </Section>

      {/* 5. Custos em números */}
      <Section tone="dark">
        <SectionHead light eyebrow="Custos e regras" title={<>Os números, antes de visitar.</>} text="Com clareza: o que paga, quanto o banco empresta e até onde vai a taxa de esforço." />
        <StatsRow light items={NUMBERS} />
      </Section>

      {/* 6. Falar com uma pessoa (Opendoor: "online, mas nunca sozinho") */}
      <Section>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <motion.div className="md:col-span-6" {...fadeUp()}>
            <Eyebrow>Quem o acompanha</Eyebrow>
            <Title className="mt-5">Um responsável, do primeiro contacto à escritura.</Title>
            <Lead className="mt-6 max-w-lg">
              O Hugo Marques, gestor de compradores e visitas, acompanha-o com a equipa: base de compradores, visitas, propostas,
              crédito, CPCV e escritura. Pode falar com ele diretamente.
            </Lead>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Btn href="https://wa.me/351967708397">Falar por WhatsApp</Btn>
              <Btn href="/equipe" variant="ghost-dark">Conhecer a equipa</Btn>
            </div>
          </motion.div>
          <motion.div className="md:col-span-5 md:col-start-8" {...fadeUp(0.1)}>
            <ArchImage src="/pessoas/mulher-sala.jpg" className="aspect-[4/5] w-full" />
          </motion.div>
        </div>
      </Section>

      {/* 7. Chamada final */}
      <DarkCta
        id="formulario-comprador"
        eyebrow="Para quem compra"
        title="Entre na base de compradores."
        text="Diga-nos o que procura e quanto pode investir. Ajudamos com a simulação de crédito e enviamos-lhe as casas compatíveis antes de chegarem aos portais."
        image="/pessoas/familia-mesa.jpg"
      >
        <Btn href="#simulador" variant="solid-light">Simular crédito</Btn>
        <Btn href="/oportunidade" variant="ghost-light">Ver um dossier</Btn>
      </DarkCta>

      {/* 8. Perguntas */}
      <Section>
        <FaqList items={FAQS} title="Perguntas de quem compra." />
      </Section>
    </MonoPage>
  );
}
