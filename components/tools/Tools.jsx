"use client";

import React, { useMemo, useState } from "react";
import { CreditSimulator, impostosCompra } from "@/components/mono/CreditSimulator";
import { NetSimulator } from "@/components/inicio/NetSimulator";

// Calculadoras das páginas /ferramentas. Todas correm no navegador, sem guardar dados.
// Estilo MONO: branco, Inter, linhas finas.

const nf = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur = (n) => `${nf.format(Math.round(n || 0))} €`;
const eur2 = (n) => `${nf2.format(n || 0)} €`;
const digits = (s) => Number(String(s).replace(/[^\d]/g, "")) || 0;
const dec = (s) => Number(String(s).replace(/\s/g, "").replace(",", ".")) || 0;

const label = "mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-600";
const field =
  "h-12 w-full border border-neutral-300 bg-white px-4 text-[17px] tabular-nums text-[#221A16] outline-none transition-colors focus:border-[#221A16]";

function Money({ id, label: l, value, onChange, hint }) {
  return (
    <div>
      <label htmlFor={id} className={label}>{l}</label>
      <div className="relative">
        <input id={id} inputMode="numeric" className={`${field} pr-10`} value={nf.format(value)} onChange={(e) => onChange(Math.min(digits(e.target.value), 20000000))} />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600">€</span>
      </div>
      {hint && <p className="mt-1.5 text-[12px] text-neutral-600">{hint}</p>}
    </div>
  );
}

function Num({ id, label: l, value, onChange, suffix, hint, step = "0.01" }) {
  return (
    <div>
      <label htmlFor={id} className={label}>{l}</label>
      <div className="relative">
        <input id={id} type="number" step={step} className={`${field} pr-12`} value={value} onChange={(e) => onChange(dec(e.target.value))} />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600">{suffix}</span>}
      </div>
      {hint && <p className="mt-1.5 text-[12px] text-neutral-600">{hint}</p>}
    </div>
  );
}

function Choice({ label: l, value, options, onChange }) {
  return (
    <div>
      <p className={label}>{l}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map(([v, t]) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={`min-h-[44px] border px-3 text-[14px] transition-colors ${value === v ? "border-[#221A16] bg-[#221A16] text-white" : "border-neutral-300 text-[#221A16] hover:border-[#221A16]"}`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function Row({ k, v, strong, neg, sub }) {
  return (
    <div className={`flex items-baseline justify-between gap-6 border-b border-neutral-200 py-3 ${strong ? "text-[#221A16]" : ""}`}>
      <span className={strong ? "text-[15px] font-medium" : "text-[14px] text-neutral-600"}>
        {k}
        {sub && <span className="block text-[12px] text-neutral-600">{sub}</span>}
      </span>
      <span className={`shrink-0 tabular-nums ${strong ? "text-[22px] font-medium" : "text-[15px]"} ${neg ? "text-[#93664C]" : ""}`}>{v}</span>
    </div>
  );
}

function Panel({ inputs, results, note }) {
  return (
    <div className="grid grid-cols-1 gap-8 border border-neutral-200 bg-white p-5 md:grid-cols-2 md:gap-12 md:p-10">
      <div className="space-y-5">{inputs}</div>
      <div>
        {results}
        {note && <p className="mt-4 text-[12px] leading-relaxed text-neutral-600">{note}</p>}
      </div>
    </div>
  );
}

const openSeller = (detail = {}) => window.dispatchEvent(new CustomEvent("open-investment-form", { detail }));

// ── Quanto recebe na venda ──
function ToolNet() {
  return (
    <div className="border border-neutral-200 bg-[#F5F0EA] p-5 md:p-10">
      <NetSimulator idPrefix="tool-net" eyebrow="Simulador · Venda tradicional" onContinue={(sim) => openSeller({ simulacao: sim })} />
    </div>
  );
}

// ── Crédito habitação ──
function ToolCredit() {
  const onContinue = (v, r) => {
    const preco = v.preco || 0;
    const share = preco ? r.entradaReal / preco : 0;
    const capital = share < 0.1 ? "Menos de 10% do preço" : share <= 0.2 ? "10% a 20% do preço" : "Mais de 20% do preço";
    window.dispatchEvent(new CustomEvent("open-buyer-form", { detail: { orcamento: String(Math.round(preco)), capital, credito: "Fiz uma simulação" } }));
  };
  return <CreditSimulator onContinue={onContinue} />;
}

// ── Comissão de imobiliária ──
function ToolComissao() {
  const [preco, setPreco] = useState(200000);
  const [taxa, setTaxa] = useState(5);
  const base = (preco * taxa) / 100;
  const iva = base * 0.23;
  return (
    <Panel
      inputs={
        <>
          <Money id="com-preco" label="Preço de venda" value={preco} onChange={setPreco} />
          <Num id="com-taxa" label="Comissão" suffix="%" value={taxa} onChange={setTaxa} step="0.5" hint="O mais comum em Portugal é 5%, por vezes com um mínimo fixo." />
        </>
      }
      results={
        <>
          <Row k={`Comissão (${nf2.format(taxa)}%)`} v={eur(base)} />
          <Row k="IVA a 23%" v={eur(iva)} />
          <Row k="Total que paga" v={eur(base + iva)} strong neg />
          <Row k="Fica para si (antes de outros custos)" v={eur(preco - base - iva)} />
          <div className="mt-6 border border-neutral-200 bg-[#F5F0EA] p-4 text-[14px] leading-relaxed text-neutral-700">
            <span className="font-medium text-[#221A16]">Com a Qamar:</span> combinamos consigo quanto recebe. Se vendermos por esse valor,
            não paga comissão. A nossa remuneração é só o que conseguirmos acima.
          </div>
        </>
      }
      note="Exemplo: 200.000 € × 5% = 10.000 €; mais 23% de IVA = 12.300 €."
    />
  );
}

// ── IMT e Imposto do Selo ──
function ToolIMT() {
  const [preco, setPreco] = useState(250000);
  const [hpp, setHpp] = useState(true);
  const [jovem, setJovem] = useState(false);
  const r = impostosCompra(preco, { hpp, jovem: hpp && jovem });
  return (
    <Panel
      inputs={
        <>
          <Money id="imt-preco" label="Preço de compra (ou valor patrimonial, se for maior)" value={preco} onChange={setPreco} />
          <Choice label="Destino" value={hpp} onChange={setHpp} options={[[true, "Habitação própria"], [false, "Secundária / investimento"]]} />
          {hpp && <Choice label="IMT Jovem (até 35 anos, 1.ª casa)" value={jovem} onChange={setJovem} options={[[false, "Não"], [true, "Sim"]]} />}
        </>
      }
      results={
        <>
          <Row k="IMT" v={eur2(r.imt)} sub={r.isento === "total" ? "Isenção total (IMT Jovem)" : r.isento === "parcial" ? "Isenção parcial (IMT Jovem)" : null} />
          <Row k="Imposto do Selo (0,8%)" v={eur2(r.selo)} />
          <Row k="Total de impostos na compra" v={eur2(r.imt + r.selo)} strong />
        </>
      }
      note="Tabelas de IMT de 2026 para o continente. Não inclui o Imposto do Selo do crédito (0,6% do montante), registos nem escritura: veja o simulador de crédito para o total."
    />
  );
}

// ── Prestação do crédito ──
function ToolPrestacao() {
  const [montante, setMontante] = useState(200000);
  const [anos, setAnos] = useState(40);
  const [taxa, setTaxa] = useState(3.9);
  const r = taxa / 100 / 12;
  const n = Math.max(1, Math.round(anos * 12));
  const p = r === 0 ? montante / n : (montante * r) / (1 - Math.pow(1 + r, -n));
  const juros = p * n - montante;
  return (
    <Panel
      inputs={
        <>
          <Money id="pr-montante" label="Montante do empréstimo" value={montante} onChange={setMontante} />
          <Num id="pr-anos" label="Prazo" suffix="anos" value={anos} onChange={(v) => setAnos(Math.min(40, Math.max(1, v)))} step="1" hint="Até 40 anos até aos 30 anos de idade; 37 até aos 35; 35 acima." />
          <Num id="pr-taxa" label="Taxa de juro (TAN)" suffix="%" value={taxa} onChange={setTaxa} hint="Euribor + spread, ou a taxa fixa proposta pelo banco." />
        </>
      }
      results={
        <>
          <Row k="Prestação mensal" v={eur2(p)} strong />
          <Row k="Total pago ao banco" v={eur(p * n)} />
          <Row k="Total de juros" v={eur(juros)} neg />
        </>
      }
      note="Só capital e juros. Os seguros de vida e multirriscos e o Imposto do Selo sobre os juros acrescem; o simulador de crédito completo inclui tudo."
    />
  );
}

// ── Taxa de esforço ──
function ToolEsforco() {
  const [rendimento, setRendimento] = useState(2800);
  const [prestacao, setPrestacao] = useState(900);
  const [outros, setOutros] = useState(0);
  const t = rendimento > 0 ? (prestacao + outros) / rendimento : 0;
  const max50 = Math.max(0, rendimento * 0.5 - outros);
  const status = t <= 0.35 ? ["Confortável", "text-[#4E3D33]"] : t <= 0.5 ? ["No limite do Banco de Portugal", "text-[#93664C]"] : ["Acima do limite", "text-[#93664C]"];
  return (
    <Panel
      inputs={
        <>
          <Money id="te-rend" label="Rendimento líquido mensal do agregado" value={rendimento} onChange={setRendimento} hint="Média de 12 meses, depois de impostos." />
          <Money id="te-prest" label="Prestação do novo crédito" value={prestacao} onChange={setPrestacao} />
          <Money id="te-outros" label="Outros créditos por mês" value={outros} onChange={setOutros} hint="Carro, crédito pessoal, cartões." />
        </>
      }
      results={
        <>
          <Row k="Taxa de esforço" v={`${nf2.format(t * 100)} %`} strong />
          <p className={`mt-3 text-[15px] font-medium ${status[1]}`}>{status[0]}</p>
          <Row k="Prestação máxima (50%)" v={eur(max50)} />
          <Row k="Prestação recomendada (35%)" v={eur(Math.max(0, rendimento * 0.35 - outros))} />
        </>
      }
      note="O banco testa a taxa de esforço também com uma subida dos juros. Use o simulador de crédito para ver o teste completo."
    />
  );
}

// ── Mais-valias na venda de casa ──
function ToolMaisValias() {
  const [venda, setVenda] = useState(300000);
  const [compra, setCompra] = useState(180000);
  const [coef, setCoef] = useState(1.0);
  const [despesas, setDespesas] = useState(15000);
  const [reinv, setReinv] = useState(0);
  const [taxa, setTaxa] = useState(37);
  const [hpp, setHpp] = useState(true);
  const r = useMemo(() => {
    const aquisicao = compra * (coef || 1);
    const ganho = Math.max(0, venda - aquisicao - despesas);
    // reinvestimento em habitação própria (só HPP): exclui a parte proporcional reinvestida
    const parteExcluida = hpp && venda > 0 ? Math.min(1, reinv / venda) : 0;
    const ganhoTributavel = ganho * (1 - parteExcluida);
    const englobado = ganhoTributavel * 0.5;
    return { aquisicao, ganho, ganhoTributavel, englobado, imposto: englobado * (taxa / 100) };
  }, [venda, compra, coef, despesas, reinv, taxa, hpp]);
  return (
    <Panel
      inputs={
        <>
          <Money id="mv-venda" label="Valor de venda" value={venda} onChange={setVenda} />
          <Money id="mv-compra" label="Valor de compra" value={compra} onChange={setCompra} />
          <Num id="mv-coef" label="Coeficiente de desvalorização da moeda" value={coef} onChange={setCoef} hint="Publicado todos os anos em portaria, conforme o ano de compra (1,00 se a compra tiver menos de 24 meses)." />
          <Money id="mv-desp" label="Despesas e obras dos últimos 12 anos" value={despesas} onChange={setDespesas} hint="IMT, escritura, comissão, obras de valorização com fatura." />
          <Choice label="A casa era habitação própria e permanente?" value={hpp} onChange={setHpp} options={[[true, "Sim"], [false, "Não"]]} />
          {hpp && <Money id="mv-reinv" label="Valor a reinvestir noutra habitação própria" value={reinv} onChange={setReinv} />}
          <Num id="mv-taxa" label="Taxa marginal de IRS estimada" suffix="%" value={taxa} onChange={setTaxa} step="1" />
        </>
      }
      results={
        <>
          <Row k="Valor de aquisição corrigido" v={eur(r.aquisicao)} />
          <Row k="Mais-valia" v={eur(r.ganho)} />
          <Row k="Mais-valia sujeita a imposto" v={eur(r.ganhoTributavel)} />
          <Row k="Parte que entra no IRS (50%)" v={eur(r.englobado)} />
          <Row k="Imposto estimado" v={eur(r.imposto)} strong neg />
        </>
      }
      note="Estimativa para residentes. Só 50% da mais-valia é englobada no IRS. O reinvestimento em habitação própria (prazos de 24 meses antes e 36 meses depois) pode excluir a tributação. Confirme sempre com um contabilista."
    />
  );
}

export const TOOL_COMPONENTS = {
  "simulador-venda-casa": ToolNet,
  "simulador-credito-habitacao": ToolCredit,
  "calculadora-comissao-imobiliaria": ToolComissao,
  "calculadora-imt": ToolIMT,
  "calculadora-prestacao-credito": ToolPrestacao,
  "calculadora-taxa-de-esforco": ToolEsforco,
  "calculadora-mais-valias": ToolMaisValias,
};

export function ToolRenderer({ slug }) {
  const C = TOOL_COMPONENTS[slug];
  return C ? <C /> : null;
}
