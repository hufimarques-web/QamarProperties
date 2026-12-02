"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Scroll suave no computador (Lenis): a roda do rato desliza com inércia, sem saltos,
// e as animações presas ao scroll acompanham frame a frame. O utilizador manda sempre:
// não há cenas que tocam sozinhas nem paragens forçadas.
// No telemóvel e no tablet fica o scroll nativo do dedo (o mais fluido nesses aparelhos).
// Pára quando um modal bloqueia a página (body com overflow: hidden) e respeita
// "reduzir movimento". Zonas com scroll próprio: atributo data-lenis-prevent.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -90 },
      autoResize: true,
    });
    window.lenis = lenis;

    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });

    // modais e entrada: quando a página fica bloqueada, o Lenis também pára
    const sync = () => {
      const locked = getComputedStyle(document.body).overflow === "hidden" || document.documentElement.style.overflow === "hidden";
      if (locked) lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    sync();

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      lenis.destroy();
      delete window.lenis;
    };
  }, []);
  return null;
}
