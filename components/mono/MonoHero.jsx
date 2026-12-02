"use client";

import React, { useEffect, useState } from "react";
import { HeroSplit } from "./heroes/HeroSplit";
import { HeroStrip } from "./heroes/HeroStrip";
import { HeroDusk } from "./heroes/HeroDusk";
import { HeroEra } from "./heroes/HeroEra";
import { HeroField } from "./heroes/HeroField";
import { HeroMask } from "./heroes/HeroMask";
import { HeroMosaic } from "./heroes/HeroMosaic";
import { HeroMarquee } from "./heroes/HeroMarquee";
import { HeroRing } from "./heroes/HeroRing";
import { HeroPanels } from "./heroes/HeroPanels";
import { HeroBlinds } from "./heroes/HeroBlinds";
import { HeroLens } from "./heroes/HeroLens";
import { HeroTiles } from "./heroes/HeroTiles";
import { SANS } from "./heroes/sans";

export { SANS };

// Topo da página inicial. Há várias propostas para comparar.
// Para escolher: abrir o site com ?hero=1 (até 8). Com ?hero no endereço
// aparece uma barra pequena em baixo à esquerda para trocar entre elas.
const HEROES = [
  { n: 5, name: "Campo de fotos", C: HeroField },
  { n: 1, name: "Dividido", C: HeroSplit },
  { n: 2, name: "Faixa de fotos", C: HeroStrip },
  { n: 3, name: "Fim do dia", C: HeroDusk },
  { n: 4, name: "Palavra gigante", C: HeroEra },
  { n: 6, name: "Foto nas letras", C: HeroMask },
  { n: 7, name: "Mosaico", C: HeroMosaic },
  { n: 8, name: "Texto a correr", C: HeroMarquee },
  { n: 9, name: "Carrossel 3D", C: HeroRing },
  { n: 10, name: "Painéis", C: HeroPanels },
  { n: 11, name: "Persianas", C: HeroBlinds },
  { n: 12, name: "Janela", C: HeroLens },
  { n: 13, name: "Azulejos", C: HeroTiles },
];
const DEFAULT = 12;

export function MonoHero({ ready = true }) {
  const [n, setN] = useState(DEFAULT);
  const [picker, setPicker] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("hero");
    if (q) {
      setPicker(true);
      const k = Number(q);
      if (HEROES.some((h) => h.n === k)) setN(k);
    }
  }, []);
  const choose = (k) => {
    setN(k);
    const u = new URL(window.location.href);
    u.searchParams.set("hero", String(k));
    window.history.replaceState(null, "", u);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const H = (HEROES.find((h) => h.n === n) || HEROES[0]).C;

  return (
    <>
      <H key={n} ready={ready} />
      {picker && (
        <div
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 z-[1200] flex items-center gap-1 border border-black/10 bg-white/95 p-1 text-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur md:bottom-6 md:left-6"
          style={{ fontFamily: SANS }}
        >
          <span className="px-2 text-neutral-500">Topo</span>
          {HEROES.map((h) => (
            <button
              key={h.n}
              type="button"
              onClick={() => choose(h.n)}
              title={h.name}
              className={`min-w-[36px] px-2.5 py-2 font-medium transition-colors ${n === h.n ? "bg-[#0A0A0A] text-white" : "text-[#0A0A0A] hover:bg-neutral-100"}`}
            >
              {h.n}
              <span className="ml-1.5 hidden font-normal 2xl:inline">{h.name}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
