"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// 1. Os gradientes mexem-se sempre (globals.css); fora do ecrã ficam em pausa, para poupar bateria.
// 2. Imagens: pedidas quando estão a dois ecrãs de distância, para já estarem prontas ao chegar.
export function GradientPause() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)),
      { rootMargin: "150px 0px" }
    );
    document.querySelectorAll(".q-paper, .silk-dark, .q-glow, svg:has(.q-art-float)").forEach((el) => io.observe(el));
    const warm = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.loading = "eager";
          warm.unobserve(e.target);
        }),
      { rootMargin: "200% 0px" }
    );
    const watch = () => document.querySelectorAll('img[loading="lazy"]').forEach((im) => warm.observe(im));
    watch();
    // imagens que aparecem depois (cartões, separadores)
    let t = 0;
    const mo = new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(watch, 400);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      warm.disconnect();
      mo.disconnect();
      clearTimeout(t);
    };
  }, [path]);
  return null;
}
