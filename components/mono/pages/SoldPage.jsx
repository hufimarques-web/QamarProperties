"use client";

import React from "react";
import { motion } from "framer-motion";
import { MonoPage, Section, SectionHead, PageHero, DarkCta, Btn, RevealImage, fadeUp, openSeller } from "../MonoKit";
import { VENDIDOS } from "@/lib/vendidos";

// /ultimos-vendidos — casas vendidas pela Qamar, com o valor pedido, o valor de venda e o prazo.
// Página oculta por agora: não está no menu nem no sitemap e pede aos motores para não indexar.
// Os dados vêm de lib/vendidos.js (só vendas reais).

const eur = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function Sold({ v, i }) {
  return (
    <motion.article className="border-t border-neutral-200 pt-6" {...fadeUp((i % 3) * 0.08)}>
      {v.foto && <RevealImage src={v.foto} alt={`${v.tipo} em ${v.zona}`} className="aspect-[4/3] w-full" />}
      <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.2em] text-neutral-500">
        {v.tipo} · {v.zona}
      </p>
      <dl className="mt-5 grid grid-cols-3 gap-4 text-[13px] text-neutral-500">
        <div>
          <dt>Pedido</dt>
          <dd className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#0A0A0A]">{eur.format(v.pedido)}</dd>
        </div>
        <div>
          <dt>Vendido</dt>
          <dd className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#0A0A0A]">{eur.format(v.vendido)}</dd>
        </div>
        <div>
          <dt>Prazo</dt>
          <dd className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#0A0A0A]">{v.dias} dias</dd>
        </div>
      </dl>
    </motion.article>
  );
}

export function SoldPage() {
  return (
    <MonoPage>
      <PageHero
        eyebrow="Últimos vendidos"
        title="Casas que já vendemos."
        text="Para cada casa: o valor que o proprietário nos disse, o valor da escritura e quantos dias demorou."
      >
        <Btn onClick={openSeller}>Pedir estudo de mercado</Btn>
      </PageHero>

      <Section>
        {VENDIDOS.length ? (
          <>
            <SectionHead eyebrow="Vendas recentes" title="Pedido, vendido e prazo." />
            <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-20 md:grid-cols-3">
              {VENDIDOS.map((v, i) => (
                <Sold key={`${v.zona}-${v.data}-${i}`} v={v} i={i} />
              ))}
            </div>
          </>
        ) : (
          <motion.div className="border-t border-neutral-200 py-16 text-center" {...fadeUp()}>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-neutral-500">Lista de vendas</p>
            <p className="mx-auto mt-5 max-w-xl text-[22px] leading-snug tracking-[-0.02em] text-[#0A0A0A] md:text-[28px]">
              Peça-nos a lista das últimas vendas, com valor pedido, valor de venda e prazo.
            </p>
          </motion.div>
        )}
      </Section>

      <DarkCta
        eyebrow="A sua casa"
        title="A próxima pode ser a sua."
        text="Diga quanto quer receber. Mais de 3 propostas em 30 dias, sem comissão a somar."
        image="/real/sala-janelas.jpg"
      >
        <Btn variant="solid-light" onClick={openSeller}>Pedir estudo de mercado</Btn>
      </DarkCta>
    </MonoPage>
  );
}
