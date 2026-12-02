"use client";

import React from "react";
import { HeroLens } from "./heroes/HeroLens";
import { SANS } from "./heroes/sans";

export { SANS };

// Topo da página inicial: QAMAR do logótipo ao centro e uma janela que segue o
// rato com a fotografia por dentro (ver heroes/HeroLens.jsx).
export function MonoHero({ ready = true }) {
  return <HeroLens ready={ready} />;
}
