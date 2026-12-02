"use client";

import { useEffect } from "react";

// Realizador do scroll.
//
// As secções marcadas com data-scene são "cenas" presas ao ecrã (sticky). Para não obrigar
// a dar muito scroll, cada cena avança por passos:
//   data-scene-stops="0,0.5,1"  → frações da cena onde a animação pára (por omissão "0,1")
//   data-scene-duration="2.4"   → duração da cena inteira, em segundos
//
// Computador (rato e trackpad): um gesto dentro de uma cena toca o passo seguinte, com
// movimento suave. Um gesto no sentido contrário inverte o movimento sem travar; um gesto
// novo durante a animação encadeia o passo seguinte. A inércia do trackpad é reconhecida
// pela forma do gesto (impulsos a diminuir) e ignorada. Fora das cenas: scroll normal.
// Teclado: setas, Page Up/Down e espaço avançam passo a passo dentro das cenas.
//
// Telemóvel e tablet: scroll nativo do dedo (o mais fluido), com pontos de paragem nativos
// (CSS scroll-snap) em cada passo das cenas: um deslizar leva ao passo seguinte.
//
// Respeita "reduzir movimento", o zoom (Ctrl + roda), modais abertos e zonas com scroll próprio.

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function readScenes() {
  const vh = window.innerHeight;
  const y0 = window.scrollY;
  const max = document.documentElement.scrollHeight - vh;
  return [...document.querySelectorAll("[data-scene]")]
    .map((el) => {
      const r = el.getBoundingClientRect();
      if (!r.height || r.height <= vh + 4) return null;
      const start = r.top + y0;
      const len = r.height - vh;
      const fr = (el.dataset.sceneStops || "0,1").split(",").map(Number).filter((f) => f >= 0 && f <= 1).sort((a, b) => a - b);
      // o início e o fim da cena só contam como passo se não houver já um passo ali perto
      if (fr[0] > 0.08) fr.unshift(0);
      if (fr[fr.length - 1] < 0.92) fr.push(1);
      const stops = fr.map((f) => Math.min(max, Math.round(start + f * len)));
      // passo de saída: um gesto depois do último passo leva ao início da secção seguinte
      const exit = Math.min(max, Math.round(start + r.height));
      if (exit - stops[stops.length - 1] > 8) stops.push(exit);
      const dur = parseFloat(el.dataset.sceneDuration || "2") * 1000;
      return { el, start, len, stops, dur };
    })
    .filter(Boolean);
}

function canScrollInside(el, dy) {
  while (el instanceof Element && el !== document.body && el !== document.documentElement) {
    const oy = getComputedStyle(el).overflowY;
    if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
      if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      if (dy < 0 && el.scrollTop > 0) return true;
    }
    el = el.parentElement;
  }
  return false;
}

const locked = () =>
  getComputedStyle(document.body).overflow === "hidden" || document.documentElement.style.overflow === "hidden";

// ── Telemóvel: pontos de paragem nativos ──
function setupTouchSnaps() {
  const anchors = [];
  const build = () => {
    anchors.splice(0).forEach((a) => a.remove());
    for (const s of readScenes()) {
      for (const y of s.stops) {
        const a = document.createElement("div");
        a.className = "scene-snap";
        a.setAttribute("aria-hidden", "true");
        a.style.top = `${y - s.start}px`;
        s.el.appendChild(a);
        anchors.push(a);
      }
    }
  };
  let t;
  const rebuild = () => {
    clearTimeout(t);
    t = setTimeout(build, 150);
  };
  build();
  document.documentElement.classList.add("scene-snapping");
  // só a largura conta: a barra do browser a mostrar/esconder muda a altura e não deve refazer tudo
  let w = window.innerWidth;
  const onResize = () => {
    if (window.innerWidth !== w) {
      w = window.innerWidth;
      rebuild();
    }
  };
  window.addEventListener("resize", onResize);
  const ro = new ResizeObserver(rebuild);
  ro.observe(document.body);
  return () => {
    clearTimeout(t);
    window.removeEventListener("resize", onResize);
    ro.disconnect();
    anchors.forEach((a) => a.remove());
    document.documentElement.classList.remove("scene-snapping");
  };
}

// ── Computador: cenas por passos ──
function setupDirector() {
  let scenes = [];
  let dirty = true;
  const get = () => {
    if (dirty || scenes.some((s) => !s.el.isConnected)) {
      scenes = readScenes();
      dirty = false;
    }
    return scenes;
  };
  const ro = new ResizeObserver(() => (dirty = true));
  ro.observe(document.body);

  // animação
  let raf = 0;
  let anim = null; // { from, to, t0, dur, ease, dir, scene }
  let queued = null;
  const playing = () => !!anim;

  const stepTarget = (dir, fromY, reach) => {
    for (const s of get()) {
      const first = s.stops[0];
      const last = s.stops[s.stops.length - 1];
      if (dir > 0 && fromY >= first - reach && fromY < last - 2) {
        const to = s.stops.find((v) => v > fromY + 2);
        return to == null ? null : { s, to };
      }
      if (dir < 0 && fromY > first + 2 && fromY <= last + reach) {
        const to = [...s.stops].reverse().find((v) => v < fromY - 2);
        return to == null ? null : { s, to };
      }
    }
    return null;
  };

  const run = (target, dir, retarget = false) => {
    cancelAnimationFrame(raf);
    const from = window.scrollY;
    const dist = Math.abs(target.to - from);
    if (dist < 2) {
      anim = null;
      return;
    }
    const share = Math.min(1, dist / (target.s.len || 1));
    const dur = Math.min(1500, Math.max(650, target.s.dur * share));
    anim = { from, to: target.to, t0: performance.now(), dur, ease: retarget ? easeOut : easeInOut, dir, s: target.s };
    const tick = (now) => {
      if (!anim) return;
      const k = Math.min(1, (now - anim.t0) / anim.dur);
      window.scrollTo({ top: anim.from + (anim.to - anim.from) * anim.ease(k), behavior: "instant" });
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        const done = anim;
        anim = null;
        lastEnd = performance.now();
        lastEndDir = done.dir;
        if (queued && queued.dir === done.dir) {
          const q = stepTarget(queued.dir, window.scrollY, 0);
          queued = null;
          if (q) run(q, done.dir);
        } else queued = null;
      }
    };
    raf = requestAnimationFrame(tick);
  };

  // reconhecer gestos novos vs. inércia do trackpad
  let lastWheel = 0;
  let lastMag = 0;
  let lastEnd = -Infinity;
  let lastEndDir = 0;
  const isNewGesture = (e, now) => {
    const mag = Math.abs(e.deltaY);
    const gap = now - lastWheel;
    // gesto novo: depois de uma pausa, ao mudar de sentido, ou um impulso que nasce de quase zero
    // (um dedo a recomeçar no fim da inércia). A subida normal no início de um gesto não conta.
    const fresh = gap > 180 || Math.sign(e.deltaY) !== Math.sign(lastSign) || (lastMag < 12 && mag > lastMag * 2.5 + 10);
    lastWheel = now;
    lastMag = mag;
    lastSign = e.deltaY;
    return fresh;
  };
  let lastSign = 0;

  const onWheel = (e) => {
    if (e.ctrlKey || locked() || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (canScrollInside(e.target, e.deltaY)) return;
    const dir = Math.sign(e.deltaY);
    if (!dir) return;
    const now = performance.now();
    const fresh = isNewGesture(e, now);

    if (playing()) {
      e.preventDefault();
      if (!fresh) return;
      if (dir !== anim.dir) {
        // inverter a meio, sem travar
        const t = stepTarget(dir, window.scrollY, 0);
        queued = null;
        if (t) run(t, dir, true);
        return;
      }
      queued = { dir };
      return;
    }

    const reach = Math.min(Math.abs(e.deltaY) * 2, window.innerHeight * 0.5);
    const target = stepTarget(dir, window.scrollY, reach);
    if (!target) return; // fora das cenas: scroll normal
    e.preventDefault();
    // inércia (eventos contínuos do mesmo gesto) nunca avança um passo novo
    if (!fresh) return;
    run(target, dir);
  };

  const onKey = (e) => {
    if (locked() || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(tag) || e.target?.isContentEditable) return;
    const down = ["ArrowDown", "PageDown", " "].includes(e.key) && !(e.key === " " && e.shiftKey);
    const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
    if (!down && !up) return;
    const dir = down ? 1 : -1;
    const t = stepTarget(dir, window.scrollY, window.innerHeight * 0.3);
    if (!t) return;
    e.preventDefault();
    if (playing() && dir === anim.dir) {
      queued = { dir };
      return;
    }
    run(t, dir, playing());
  };

  // se o utilizador arrastar a barra ou usar outra forma de scroll, a animação cede
  const onPointer = () => {
    if (playing()) {
      cancelAnimationFrame(raf);
      anim = null;
      queued = null;
    }
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("pointerdown", onPointer, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("pointerdown", onPointer);
  };
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    return fine ? setupDirector() : setupTouchSnaps();
  }, []);
  return null;
}
