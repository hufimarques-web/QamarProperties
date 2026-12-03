"use client";

import React from "react";
import { MonoPage, Section, SectionHead, PageHero, NumberedRows, Columns, DarkCta, Btn, openBuyer } from "../MonoKit";
import { VipMap, MAP_BG } from "../VipMap";

// /lista-vip — lista de compradores que veem as casas antes dos portais.
// Página oculta por agora: não está no menu nem no sitemap e pede aos motores para não indexar.

const STEPS = [
  {
    label: "Inscrição",
    title: "Diga-nos o que procura.",
    text: "Zona, tipologia, orçamento e como vai pagar. Leva dois minutos e fica registado só para a Qamar.",
    image: "/real/sala-janelas.jpg",
    alt: "Sala com janelas grandes",
  },
  {
    label: "Primeiro a saber",
    title: "Recebe a casa antes dos portais.",
    text: "Quando entra uma casa que encaixa no que procura, enviamos-lha antes de ser publicada, com o dossier completo.",
    image: "/real/apt-sala.jpg",
    alt: "Sala de apartamento",
  },
  {
    label: "Visita com tudo por escrito",
    title: "Visita já a saber o que compra.",
    text: "Renders, orçamento de obra, cenários de crédito e relatório técnico. Decide com a informação toda, antes de assinar.",
    image: "/casas/sala.jpg",
    alt: "Sala decorada com luz natural",
  },
];

const PERKS = [
  { title: "Antes dos portais", text: "As casas chegam primeiro a quem está na lista." },
  { title: "Dossier completo", text: "Relatório da casa, documentos e orçamentos de obra, desde o primeiro dia." },
  { title: "Crédito simulado", text: "Cenários de avaliação e prestação, para saber se cabe no seu orçamento." },
];

export function VipPage() {
  return (
    <MonoPage buyer>
      <PageHero
        eyebrow="Lista VIP"
        title="Veja as casas antes de todos."
        text="Uma lista de compradores que recebem as casas da Qamar antes de chegarem aos portais, com tudo por escrito."
        image="/real/aveiro-canal-tarde.jpg"
        imageAlt="Canal Central de Aveiro ao fim do dia"
      >
        <Btn onClick={openBuyer}>Entrar na lista VIP</Btn>
      </PageHero>

      {/* secção do mapa com o fundo da cor do mapa: o cartão funde-se e acaba em ecrã inteiro */}
      <div style={{ backgroundColor: MAP_BG }}>
        <Section className="!bg-transparent !pb-10 md:!pb-14">
          <SectionHead eyebrow="No mapa" title="As casas da lista, na Região de Aveiro." text="Filtre por zona, tipologia e orçamento. Clique numa casa para ver o essencial." />
        </Section>
        <div className="overflow-x-clip pb-16 md:pb-24">
          <VipMap />
        </div>
      </div>

      <Section>
        <SectionHead eyebrow="Como funciona" title="Três passos." text="Sem custos para quem compra." />
        <NumberedRows items={STEPS} cta={{ label: "Entrar na lista VIP", onClick: openBuyer }} />
      </Section>

      <Section tone="grey">
        <SectionHead eyebrow="O que recebe" title="Mais do que um anúncio." />
        <Columns items={PERKS} />
      </Section>

      <DarkCta
        eyebrow="Lista VIP"
        title="A próxima casa pode ser a sua."
        text="Inscreva-se e receba as casas na Região de Aveiro antes de toda a gente."
        image="/real/costa-nova.jpg"
      >
        <Btn variant="solid-light" onClick={openBuyer}>Entrar na lista VIP</Btn>
      </DarkCta>
    </MonoPage>
  );
}
