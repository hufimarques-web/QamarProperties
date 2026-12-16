"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Os gradientes mexem-se sempre (globals.css). Fora do ecrã ficam em pausa, para poupar bateria.
export function GradientPause() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)),
      { rootMargin: "150px 0px" }
    );
    document.querySelectorAll(".q-paper, .silk-dark, .q-glow").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
