"use client";

import React from "react";
import { MonoPage, Section, SectionHead, PageHero, NumberedRows, Columns, DarkCta, Btn, Eyebrow, Title, Lead } from "../MonoKit";
import { VipSignup } from "../VipSignup";

// /lista-vip — lista de compradores que veem as casas antes dos portais.
// Por agora a página serve para recolher os contactos (inscrição); o mapa das casas
// (components/mono/VipMap.jsx) fica guardado para quando a lista abrir aos inscritos.

const toForm = () => document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth", block: "start" });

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
        <Btn variant="rose" onClick={toForm}>Entrar na lista VIP</Btn>
      </PageHero>

      <Section id="inscricao" className="scroll-mt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Eyebrow>Inscrição</Eyebrow>
            <Title className="mt-5">Entre na lista.</Title>
            <div className="mt-6 max-w-[40ch]">
              <Lead>Deixe-nos o seu contacto e o que procura. Quando entrar uma casa assim, é o primeiro a saber.</Lead>
            </div>
          </div>
          <div className="md:col-span-7">
            <VipSignup />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Como funciona" title="Três passos." text="Sem custos para quem compra." />
        <NumberedRows items={STEPS} cta={{ label: "Entrar na lista VIP", onClick: toForm }} />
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
        <Btn variant="rose" onClick={toForm}>Entrar na lista VIP</Btn>
      </DarkCta>
    </MonoPage>
  );
}
