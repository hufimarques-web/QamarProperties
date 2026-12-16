"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Telemóvel: a secção fica presa ao ecrã e o scroll para baixo puxa os cartões para o lado,
// um a um, com uma ligeira rotação 3D. No computador é uma secção normal (as classes md: mandam).
// head: título; foot: texto por baixo; className: classes da grelha do computador.
const RATIO = 0.72; // px de scroll por px de lado (menos de 1 encurta a página)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function Pin({ as = "div", head, foot, light = false, className = "", children }) {
  const ref = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0.04, 0.96], [0.2, 1]);

  const paint = useCallback(
    (p) => {
      const cards = track.current ? [...track.current.children] : [];
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const t = clamp((p - 0.04) / 0.92, 0, 1) * Math.max(cards.length - 1, 1);
      cards.forEach((el, i) => {
        if (!mobile || reduced) {
          el.style.transform = "";
          el.style.opacity = "";
          return;
        }
        const d = clamp(t - i, -1, 1);
        el.style.transform = `perspective(1000px) rotateY(${(d * 16).toFixed(2)}deg) scale(${(1 - Math.abs(d) * 0.09).toFixed(4)})`;
        el.style.opacity = (1 - Math.abs(d) * 0.45).toFixed(3);
      });
    },
    [reduced]
  );
  useMotionValueEvent(scrollYProgress, "change", paint);

  useEffect(() => {
    const measure = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      setDist(mobile && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
      paint(scrollYProgress.get());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [paint, scrollYProgress]);

  // teclado: ao focar um cartão que está fora do ecrã, a página anda até ele
  const onFocus = (e) => {
    if (!dist || !ref.current || !e.target.matches(":focus-visible")) return;
    const cards = [...track.current.children];
    const i = cards.findIndex((c) => c.contains(e.target));
    if (i < 0) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + dist * RATIO * (0.04 + (0.92 * i) / Math.max(cards.length - 1, 1)) });
  };

  const Tag = motion[as];
  return (
    <div ref={ref} className="q-pin" style={{ "--pin": `${Math.round(dist * RATIO)}px` }}>
      <div className="q-pin-stick">
        <div className="max-md:px-5">{head}</div>
        <Tag ref={track} className={`q-pin-track ${className}`} style={{ x }} onFocus={onFocus}>
          {children}
        </Tag>
        {foot && <div className="max-md:px-5">{foot}</div>}
        <div aria-hidden="true" className={`q-pin-bar md:hidden ${light ? "q-pin-bar--light" : ""}`}>
          <motion.span style={{ scaleX: bar }} />
        </div>
      </div>
    </div>
  );
}
