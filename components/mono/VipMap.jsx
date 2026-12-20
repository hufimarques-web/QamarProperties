"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { VIP_CASAS, VIP_EXEMPLOS } from "@/lib/vip";
import { openBuyer } from "./MonoKit";

// Mapa da Lista VIP: a Região de Aveiro com as casas em pontos redondos com fotografia;
// pontos próximos juntam-se num círculo com o número. Filtros em cima (zona, tipologia,
// orçamento), arrastar para mover, + e − para aproximar, e um cartão ao clicar.
// Mapa base: azulejos do OpenStreetMap passados a cinzento claro (sem biblioteca externa).
// Para muito tráfego, trocar por um serviço com chave (ex.: MapTiler) em TILE_URL.

const TILE = 256;
export const MAP_BG = "#E8DFD6"; // cor de fundo igual ao mapa (a secção usa a mesma)
const MIN_Z = 10;
const MAX_Z = 16;
const START = { lat: 40.628, lon: -8.69, z: 12 };
const TILE_URL = (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const eur = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

const project = (lat, lon, z) => {
  const s = TILE * 2 ** z;
  const r = (lat * Math.PI) / 180;
  return { x: ((lon + 180) / 360) * s, y: ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * s };
};

const ZONAS = ["Todas as zonas", "Aveiro", "Ílhavo", "Costa Nova", "Gafanha"];
const TIPOS = ["Todas", "T1", "T2", "T3", "T4+", "Moradia"];
const BUDGETS = [
  { label: "Qualquer orçamento", min: 0, max: Infinity },
  { label: "Até 250.000 €", min: 0, max: 250000 },
  { label: "250.000 – 400.000 €", min: 250000, max: 400000 },
  { label: "Mais de 400.000 €", min: 400000, max: Infinity },
];

function Select({ label, value, options, onChange }) {
  return (
    <label className="relative flex min-w-0 flex-1 flex-col px-4 py-2 md:px-5">
      <span className="text-[10px] text-neutral-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none truncate bg-transparent pr-5 text-[13px] text-[#221A16] outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute bottom-3 right-3 md:right-4" width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 9l6 6 6-6" stroke="#221A16" strokeWidth="2" />
      </svg>
    </label>
  );
}

export function VipMap() {
  const demo = VIP_CASAS.length === 0;
  const all = demo ? VIP_EXEMPLOS : VIP_CASAS;
  const wrap = useRef(null);
  const stage = useRef(null);
  // entrada: o mapa sobe e cresce a partir de um cartão com cantos redondos,
  // por cima das fotografias das casas desfocadas, que se apagam à medida que ele chega
  const { scrollYProgress: ep } = useScroll({ target: stage, offset: ["start end", "start start"] });
  const mapScale = useTransform(ep, [0, 1], [0.72, 1]);
  const mapY = useTransform(ep, [0, 1], [90, 0]);
  const mapRadius = useTransform(ep, [0, 0.85, 1], [36, 22, 0]);
  const frame = useTransform(ep, [0, 0.85, 1], [7, 5, 0]); // moldura branca do cartão
  const bgOpacity = useTransform(ep, [0, 0.6, 1], [1, 0.7, 0]);
  const bgScale = useTransform(ep, [0, 1], [1.08, 1]);
  const pinsIn = useInView(wrap, { once: true, amount: 0.5 });
  const [size, setSize] = useState({ w: 1000, h: 600 });
  const [view, setView] = useState(() => {
    const c = project(START.lat, START.lon, START.z);
    return { cx: c.x, cy: c.y, z: START.z };
  });
  const [zona, setZona] = useState(ZONAS[0]);
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [budget, setBudget] = useState(BUDGETS[0].label);
  const [applied, setApplied] = useState({ zona: ZONAS[0], tipo: TIPOS[0], budget: BUDGETS[0].label });
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // arrastar para mover
  const drag = useRef(null);
  const onDown = (e) => {
    if (e.target.closest("[data-map-ui]")) return;
    drag.current = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
    setView((v) => ({ ...v, cx: d.cx - dx, cy: d.cy - dy }));
  };
  const onUp = () => {
    if (drag.current && !drag.current.moved) setOpen(null);
    drag.current = null;
  };

  const zoomTo = (z) =>
    setView((v) => {
      const nz = Math.max(MIN_Z, Math.min(MAX_Z, z));
      const k = 2 ** (nz - v.z);
      return { z: nz, cx: v.cx * k, cy: v.cy * k };
    });
  // roda do rato só com Ctrl/⌘ (para não prender o scroll da página)
  const onWheel = (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoomTo(view.z + (e.deltaY < 0 ? 1 : -1));
  };
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  // casas filtradas
  const list = useMemo(() => {
    const b = BUDGETS.find((x) => x.label === applied.budget) || BUDGETS[0];
    return all.filter((c) => {
      if (applied.zona !== ZONAS[0] && !c.zona.toLowerCase().includes(applied.zona.toLowerCase())) return false;
      if (applied.tipo !== TIPOS[0] && c.tipologia !== applied.tipo) return false;
      return c.preco >= b.min && c.preco < b.max;
    });
  }, [all, applied]);

  // posições no ecrã e grupos (pontos a menos de 52 px juntam-se)
  const ox = view.cx - size.w / 2;
  const oy = view.cy - size.h / 2;
  const groups = useMemo(() => {
    const out = [];
    list.forEach((c) => {
      const p = project(c.lat, c.lon, view.z);
      const sx = p.x - ox;
      const sy = p.y - oy;
      const g = out.find((q) => Math.hypot(q.sx - sx, q.sy - sy) < 52);
      if (g) {
        g.items.push(c);
        g.sx = (g.sx * (g.items.length - 1) + sx) / g.items.length;
        g.sy = (g.sy * (g.items.length - 1) + sy) / g.items.length;
      } else out.push({ sx, sy, items: [c] });
    });
    return out;
  }, [list, view.z, ox, oy]);

  // azulejos do mapa visíveis
  const tiles = [];
  const n = 2 ** view.z;
  for (let tx = Math.floor(ox / TILE); tx <= Math.floor((ox + size.w) / TILE); tx++) {
    for (let ty = Math.floor(oy / TILE); ty <= Math.floor((oy + size.h) / TILE); ty++) {
      if (ty < 0 || ty >= n) continue;
      const wx = ((tx % n) + n) % n;
      tiles.push({ key: `${view.z}-${tx}-${ty}`, src: TILE_URL(view.z, wx, ty), left: tx * TILE - ox, top: ty * TILE - oy });
    }
  }

  const sel = open && list.find((c) => c.id === open);
  const selPos = sel ? (() => { const p = project(sel.lat, sel.lon, view.z); return { x: p.x - ox, y: p.y - oy }; })() : null;

  // o cartão abre por cima do ponto; se não couber (ponto perto do topo), abre por baixo
  const below = selPos ? selPos.y < 380 : false;

  const zoomGroup = (g) => {
    const tz = Math.min(MAX_Z, view.z + 2);
    const k = 2 ** (tz - view.z);
    setView({ z: tz, cx: (g.sx + ox) * k, cy: (g.sy + oy) * k });
  };

  return (
    <div ref={stage} className="relative">
      {/* fotografias das casas, desfocadas, por trás do mapa */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-[8vh] -z-0" style={{ opacity: bgOpacity, scale: bgScale }}>
        {all.slice(0, 8).map((c, i) => (
          <motion.img
            key={c.id}
            src={/\.(jpe?g|webp)$/i.test(c.foto || "") ? `/_next/image?url=${encodeURIComponent(c.foto)}&w=256&q=60` : c.foto}
            alt=""
            loading="lazy"
            decoding="async"
            animate={{ y: [0, i % 2 ? 14 : -14, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            className="absolute rounded-full object-cover blur-[14px]"
            style={{
              width: [120, 90, 150, 100, 130, 80, 110, 140][i],
              height: [120, 90, 150, 100, 130, 80, 110, 140][i],
              left: ["4%", "22%", "44%", "68%", "86%", "12%", "56%", "80%"][i],
              top: ["2%", "84%", "90%", "82%", "6%", "40%", "-2%", "48%"][i],
            }}
          />
        ))}
      </motion.div>
      <motion.div
        className="relative overflow-hidden border-solid border-white shadow-[0_30px_80px_rgba(0,0,0,0.10)]"
        style={{ scale: mapScale, y: mapY, borderRadius: mapRadius, borderWidth: frame }}
      >
      <div
        ref={wrap}
        style={{ backgroundColor: MAP_BG }}
        className="relative h-[100svh] min-h-[520px] w-full cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing md:h-screen"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* mapa */}
        <div className="absolute inset-0 [filter:grayscale(1)_brightness(1.12)_contrast(0.78)]">
          {tiles.map((t) => (
            <img key={t.key} src={t.src} alt="" draggable={false} className="absolute h-[256px] w-[256px] max-w-none" style={{ left: t.left, top: t.top }} />
          ))}
        </div>

        {/* filtros */}
        <form
          data-map-ui
          onSubmit={(e) => {
            e.preventDefault();
            setApplied({ zona, tipo, budget });
            setOpen(null);
          }}
          className={`absolute left-1/2 top-[4.5rem] z-20 flex w-[calc(100%-2rem)] max-w-[620px] -translate-x-1/2 items-center divide-x divide-neutral-200 bg-white py-1 pl-1 pr-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-[opacity,margin] duration-700 md:top-24 ${pinsIn ? "mt-0 opacity-100" : "-mt-4 opacity-0"}`}
        >
          <Select label="Zona" value={zona} options={ZONAS} onChange={setZona} />
          <Select label="Tipologia" value={tipo} options={TIPOS} onChange={setTipo} />
          <div className="hidden min-w-0 flex-1 sm:flex">
            <Select label="Orçamento" value={budget} options={BUDGETS.map((b) => b.label)} onChange={setBudget} />
          </div>
          <button type="submit" aria-label="Procurar" className="ml-1.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-[#221A16] text-white">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
              <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </form>

        {/* pontos e grupos */}
        {groups.map((g, i) =>
          g.items.length > 1 ? (
            <button
              key={`g-${i}-${g.items[0].id}`}
              data-map-ui
              type="button"
              onClick={() => zoomGroup(g)}
              className="absolute z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2A2826] text-[12px] font-medium text-white ring-4 ring-white/70 transition-transform hover:scale-110"
              style={{ left: g.sx, top: g.sy, opacity: pinsIn ? 1 : 0, transitionDelay: pinsIn ? `${i * 70}ms` : "0ms" }}
              aria-label={`${g.items.length} casas: aproximar`}
            >
              {g.items.length}
            </button>
          ) : (
            <button
              key={g.items[0].id}
              data-map-ui
              type="button"
              onClick={() => setOpen(g.items[0].id)}
              className={`absolute z-10 size-11 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full ring-[3px] transition-[transform,opacity] duration-500 hover:scale-110 ${
                open === g.items[0].id ? "scale-110 ring-[#221A16]" : "ring-white"
              } shadow-[0_6px_18px_rgba(0,0,0,0.25)]`}
              style={{ left: g.sx, top: g.sy, opacity: pinsIn ? 1 : 0, transitionDelay: pinsIn ? `${i * 70}ms` : "0ms" }}
              aria-label={g.items[0].titulo}
            >
              <img src={g.items[0].foto} alt="" className="h-full w-full object-cover" draggable={false} />
            </button>
          )
        )}

        {/* cartão da casa */}
        <AnimatePresence>
          {sel && selPos && (
            <motion.div
              key={sel.id}
              data-map-ui
              className="absolute z-30 w-[230px] bg-white p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:w-[250px]"
              style={{ left: Math.max(125, Math.min(size.w - 125, selPos.x)), top: below ? selPos.y + 34 : selPos.y - 34 }}
              initial={{ opacity: 0, x: "-50%", y: below ? "8%" : "-92%", scale: 0.96 }}
              animate={{ opacity: 1, x: "-50%", y: below ? "0%" : "-100%", scale: 1 }}
              exit={{ opacity: 0, x: "-50%", y: below ? "8%" : "-92%", scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={sel.foto} alt={sel.titulo} className="h-full w-full object-cover" />
                <div className="absolute right-2 top-2 flex gap-1">
                  {demo && <span className="bg-[#221A16]/80 px-2 py-0.5 text-[10px] text-white">Exemplo</span>}
                  {sel.novo && <span className="bg-white px-2 py-0.5 text-[10px] text-[#221A16]">Novo</span>}
                </div>
              </div>
              <p className="mt-3 text-[14px] font-medium tracking-[-0.01em] text-[#221A16]">{sel.titulo}</p>
              <p className="mt-1 text-[11px] text-neutral-600">{sel.zona}</p>
              <p className="mt-2 flex gap-3 text-[11px] text-neutral-600">
                <span>{sel.area} m²</span>
                <span>{sel.quartos} quartos</span>
                <span>{sel.wc} WC</span>
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-3">
                <span className="text-[16px] font-medium tracking-[-0.02em] text-[#221A16]">{eur.format(sel.preco)}</span>
                <button type="button" onClick={openBuyer} className="border border-neutral-300 px-3 py-1.5 text-[11px] text-[#221A16] hover:border-[#221A16]">
                  Ver casa
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* aproximar e afastar */}
        <div data-map-ui className="absolute bottom-24 right-4 z-20 flex flex-col gap-2 md:bottom-6">
          {[
            ["+", 1],
            ["−", -1],
          ].map(([t, d]) => (
            <button key={t} type="button" onClick={() => zoomTo(view.z + d)} className="flex size-9 items-center justify-center rounded-full bg-white text-[16px] text-[#221A16] shadow-[0_6px_18px_rgba(0,0,0,0.12)]" aria-label={d > 0 ? "Aproximar" : "Afastar"}>
              {t}
            </button>
          ))}
        </div>

        {/* sem resultados */}
        {list.length === 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center">
            <p className="bg-white px-4 py-2 text-[12px] text-neutral-600 shadow">Nenhuma casa com estes filtros.</p>
          </div>
        )}

        <p className="pointer-events-none absolute bottom-1.5 left-2 z-20 text-[10px] text-neutral-600">© Colaboradores do OpenStreetMap</p>
      </div>
      </motion.div>
      {demo && <p className="mt-3 px-5 text-[12px] text-neutral-600 md:px-[5vw]">Exemplos ilustrativos. As casas da lista aparecem aqui para os membros.</p>}
    </div>
  );
}
