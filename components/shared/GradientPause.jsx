"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// 1. Animações: cada uma só existe perto do ecrã (data-near). O iPhone guarda uma camada gráfica por
//    animação e fechava a página por falta de memória. A mesma lista está no fim de globals.css.
// 2. Imagens: pedidas quando estão a ecrã e meio de distância, para já estarem prontas ao chegar.
const ANIMATED =
  ".q3d-rise, .q3d-rise-soft, .q3d-title, .q3d-media, .q3d-media-img, .q3d-lift, .q3d-fan > *, .q3d-depth, .q3d-panel-in, .q3d-panel-out, .q3d-panel-shade, [data-rv], .q-art-float, .q-phr-stick > h2, .q-grow-box, .q-grow-img, .q-grow-text, .q-hrow-track, .q-paper, .silk-dark, .btn-lux, .q-glow";

export function GradientPause() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.toggleAttribute("data-near", e.isIntersecting)),
      { rootMargin: "40% 0px" }
    );
    const warm = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.loading = "eager";
          warm.unobserve(e.target);
        }),
      { rootMargin: "150% 0px" }
    );
    const watch = () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((im) => warm.observe(im));
      document.querySelectorAll(ANIMATED).forEach((el) => io.observe(el));
    };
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
