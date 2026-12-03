"use client";

import React from "react";
import { HeroFilm } from "./heroes/HeroFilm";
import { SANS } from "./heroes/sans";

export { SANS };

// Topo da página inicial: vídeo em ecrã inteiro que passa com um só scroll
// (ver heroes/HeroFilm.jsx). O anterior, com o QAMAR e a janela, está em HeroLens.jsx.
export function MonoHero({ ready = true }) {
  return <HeroFilm ready={ready} />;
}
