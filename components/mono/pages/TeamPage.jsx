"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MonoPage, Section, SectionHead, Columns, StatsRow, ExploreLinks, Eyebrow, Title, Lead, Serif, StaggerTitle, ExpandImage,
  fadeUp, EASE, openSeller, openBuyer,
} from "../MonoKit";
import { SANS } from "../MonoHero";
import { img as rimg } from "@/lib/img";

// /equipe — equipa e contacto.
// Estrutura inspirada na página "About" da Compass:
// missão → números → as equipas → parceiros → como trabalhamos → contacto → continuar a explorar.

const NUMBERS = [
  { v: "6", k: "Equipas em cada venda, do estudo de mercado à escritura." },
  { v: "+ de 3", k: "Propostas nos primeiros 30 dias, de compradores com crédito já simulado." },
  { v: "4+", k: "Parceiros em cada processo: obras, crédito, advogado e engenheiro." },
  { v: "3 meses", k: "De acompanhamento, a partir da escritura." },
];

// equipas e responsáveis (os fundadores com fotografia, as equipas com ilustração)
const PEOPLE = [
  {
    initial: "AQ",
    img: "/real/andre.jpg",
    name: "André Barbosa Queirós",
    role: "Gestor financeiro e de processos",
    text: "Contratos, documentação, crédito e escritura. Garante que cada número e cada papel estão certos.",
  },
  {
    initial: "HM",
    img: "/real/hugo.jpg",
    name: "Hugo Marques",
    role: "Gestor de compradores e visitas",
    text: "Base de compradores, visitas acompanhadas, propostas e negociação até ao CPCV.",
  },
  {
    initial: "Vendas",
    img: "/ilustracoes/equipa-vendas.jpg",
    name: "Equipa de vendas",
    role: "Estudo de mercado e estratégia",
    text: "Estudo de mercado com vendas reais, preço, plano de venda e relação com quem vende.",
  },
  {
    initial: "Obras",
    img: "/ilustracoes/equipa-obras.jpg",
    name: "Equipa de obras",
    role: "Fiscalização e orçamentos",
    text: "Relatório do estado da casa, orçamentos de obra e execução quando é preciso agir de imediato.",
  },
  {
    initial: "3D",
    img: "/ilustracoes/equipa-imagem.jpg",
    name: "Equipa 3D e imagem",
    role: "Fotografia, plantas e 3D",
    text: "Fotografia profissional, plantas à escala e visualizações 3D do potencial da casa.",
  },
  {
    initial: "Jurídico",
    img: "/ilustracoes/equipa-juridico.jpg",
    name: "Equipa jurídica e de crédito",
    role: "Advogado, solicitador e crédito",
    text: "Certidões, licenças, contratos e intermediação de crédito, em cada processo.",
  },
];

const PARTNERS = [
  { title: "Grupo Freitas Renovações", text: "Obras, remodelações e relatório técnico em Aveiro (empresa do grupo).", href: "https://grupofreitasrenovacoes.pt" },
  { title: "Intermediário de crédito", text: "Confirma os casos com taxa de esforço mais alta." },
  { title: "Advogado e solicitador", text: "Contratos, documentos e escritura." },
  { title: "Engenheiro externo", text: "Estrutura e humidades, com olhar independente." },
];

const PRINCIPLES = [
  { meta: "01", title: "Tudo por escrito.", text: "Estudo de mercado, propostas, motivos para não comprar e o estado de cada informação." },
  { meta: "02", title: "Dizemos quem nos paga.", text: "O vendedor, e só na escritura. Ao comprador não cobramos nada, e dizemos-lhe isso desde o início." },
  { meta: "03", title: "Sem pressão.", text: "Propostas com data e validade, registadas por escrito. Se não for a casa certa, dizemo-lo." },
];

const CONTACTS = [
  { k: "WhatsApp", v: "Enviar mensagem", href: "https://wa.me/351967708397", external: true },
  { k: "Telefone", v: "+351 967 708 397", href: "tel:+351967708397" },
  { k: "Email", v: "geral@qamar.pt", href: "mailto:geral@qamar.pt" },
  { k: "Morada", v: "Aveiro, Portugal" },
];

const EXPLORE = [
  { title: "Vender", text: "Combinamos quanto recebe.", onClick: openSeller },
  { title: "Comprar", text: "Casas antes dos portais.", href: "/oportunidades" },
  { title: "Transparência", text: "Os motivos para não comprar.", href: "/depoimentos" },
  { title: "Perguntas", text: "Respostas claras.", href: "/perguntas-frequentes" },
];

export function TeamPage() {
  return (
    <MonoPage buyer>
      {/* 1. Missão: título desencontrado (Lenval) */}
      <header className="q-paper" style={{ fontFamily: SANS }}>
        <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-32 md:px-[5vw] md:pb-24 md:pt-44">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <Eyebrow>Equipa</Eyebrow>
          </motion.div>
          <StaggerTitle
            className="mt-6"
            lines={[
              { text: "Uma equipa" },
              { text: "para cada", indent: "14vw" },
              { text: "etapa.", indent: "34vw" },
            ]}
          />
          <motion.div
            className="mt-10 grid grid-cols-1 md:mt-14 md:grid-cols-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          >
            <Lead className="md:col-span-4 md:col-start-9">
              Somos gestores de propriedades: quem vende e quem compra tem sempre um responsável direto. Por trás, equipas de vendas,
              obras, imagem 3D, jurídica e de crédito trabalham na mesma casa ao mesmo tempo.
            </Lead>
          </motion.div>
        </div>
      </header>

      {/* Imagem que cresce até ao ecrã inteiro (Stillform) */}
      <ExpandImage
        src="/opt/c-escritura.jpg"
        alt="Assinatura de documentos junto a uma janela com vista para o canal"
        title={<>Uma<br />equipa</>}
        caption={
          <p className="max-w-3xl font-medium leading-[1.08] tracking-[-0.025em]" style={{ fontSize: "clamp(38px, 5vw, 88px)" }}>
            Do primeiro contacto à escritura.
          </p>
        }
      />

      {/* 2. Números */}
      <Section>
        <SectionHead eyebrow="Em números" title={<>Estrutura para vender depressa.</>} text="Cada etapa tem a sua equipa, e cada cliente tem um responsável que acompanha o processo do primeiro contacto à escritura." />
        <StatsRow items={NUMBERS} />
      </Section>

      {/* 3. As pessoas */}
      <Section tone="grey">
        <SectionHead eyebrow="As equipas" title={<>Quem trabalha na sua casa.</>} />
        <div className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-3 md:gap-4">
          {PEOPLE.map((p, i) => (
            <motion.div key={p.name} className="flex flex-col" {...fadeUp(i * 0.08)}>
              <div className="overflow-hidden rounded-[3px] bg-[#F5F0EA]">
                <img
                  {...rimg(p.img)}
                  alt={`${p.role}: ${p.name}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-[50%_8%] transition-transform duration-[1.2s] ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="border-t border-neutral-200 pt-6 mt-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-neutral-600">{p.role}</p>
                <h3 className="mt-3 text-[30px] font-medium leading-[1.05] tracking-[-0.03em] text-[#221A16] md:text-[34px]">{p.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 4. Parceiros */}
      <Section>
        <SectionHead eyebrow="Parceiros" title={<>Parceiros em cada venda.</>} text="Quem entra em cada processo, e o que faz." />
        <Columns items={PARTNERS} cols={4} />
      </Section>

      {/* 5. Como trabalhamos */}
      <Section tone="dark">
        <SectionHead light eyebrow="Como trabalhamos" title={<>Três regras, sem exceções.</>} />
        <Columns light items={PRINCIPLES} />
      </Section>

      {/* 6. Contacto */}
      <Section id="contacto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          <motion.div className="md:col-span-6" {...fadeUp()}>
            <Eyebrow>Contacto</Eyebrow>
            <Title className="mt-5">Fale connosco.</Title>
            <Lead className="mt-6 max-w-md">
              Quer saber quanto recebe pela sua casa, ou procura casa na Região de Aveiro? Fale connosco.
            </Lead>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={openSeller} className="btn-lux btn-lux--solid-dark btn-lux--block-mobile">Pedir estudo de mercado</button>
              <button type="button" onClick={openBuyer} className="btn-lux btn-lux--ghost-dark btn-lux--block-mobile">Quero comprar</button>
            </div>
          </motion.div>
          <div className="border-t border-neutral-200 md:col-span-5 md:col-start-8">
            {CONTACTS.map((c, i) => (
              <motion.div key={c.k} className="flex items-baseline justify-between gap-6 border-b border-neutral-200 py-6" {...fadeUp(i * 0.06)}>
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-neutral-600">{c.k}</p>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-right text-[18px] font-medium tracking-[-0.01em] text-[#221A16] underline-offset-4 hover:underline md:text-[20px]"
                  >
                    {c.v}
                  </a>
                ) : (
                  <p className="text-right text-[18px] font-medium tracking-[-0.01em] text-[#221A16] md:text-[20px]">{c.v}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. Continuar a explorar */}
      <Section className="!pt-14">
        <SectionHead eyebrow="Continuar" title={<>Por onde quer seguir?</>} />
        <ExploreLinks items={EXPLORE} />
      </Section>
    </MonoPage>
  );
}
