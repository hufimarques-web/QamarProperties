"use client";

import { useEffect } from "react";

// Realizador do scroll (só no computador).
// 1) Cenas "em vídeo": as secções marcadas com data-scene (as animações presas ao scroll)
//    tocam inteiras com um só gesto da roda ou do trackpad, como um vídeo.
//    data-scene-duration="2.4" define a duração (segundos) da cena inteira.
//    data-scene-stops="0.04,0.27,…" (frações da cena) faz a cena parar em cada passo.
//    O utilizador manda sempre: um gesto no sentido contrário pára a cena na hora, e um
//    gesto novo depois de a cena acabar segue logo (só a inércia do trackpad é ignorada).
// 2) Fora das cenas, a roda do rato desliza suavemente. O trackpad fica com o scroll do
//    próprio sistema, que já é suave (pôr outro por cima atrasava a página).
// No telemóvel e no tablet o scroll é sempre o do dedo: as animações seguem o dedo.
// Respeita "reduzir movimento", o zoom (Ctrl + roda), os modais abertos e as zonas com scroll próprio.

const EASE_PER_FRAME = 0.12; // scroll suave da roda: fração do caminho por frame (~60 fps)
const INERTIA_MAX_MS = 900; // tempo máximo em que a inércia do trackpad é ignorada depois de uma cena

const easeInOut = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

function canScroll(el, dy) {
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

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // telemóvel / tablet: scroll nativo do dedo, sem nada por cima
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const vh = () => window.innerHeight;
    const max = () => document.documentElement.scrollHeight - vh();

    // ── posição das cenas (medida uma vez e só de novo quando a página muda) ──
    let cache = [];
    let dirty = true;
    const measure = () => {
      const y = window.scrollY;
      cache = [...document.querySelectorAll("[data-scene]")]
        .map((el) => {
          const r = el.getBoundingClientRect();
          if (!r.height || r.height <= vh() + 4) return null;
          const start = r.top + y;
          const len = r.height - vh();
          // a cena acaba no último fotograma da animação; a passagem para a secção
          // seguinte é feita com o scroll normal
          const end = Math.min(start + len, max());
          const dur = parseFloat(el.dataset.sceneDuration || "2") * 1000;
          const stops = el.dataset.sceneStops
            ? el.dataset.sceneStops.split(",").map((f) => start + parseFloat(f) * len)
            : null;
          return { el, start, end, dur, stops };
        })
        .filter(Boolean);
      dirty = false;
    };
    const scenes = () => {
      if (dirty || cache.some((s) => !s.el.isConnected)) measure();
      return cache;
    };
    const ro = new ResizeObserver(() => (dirty = true));
    ro.observe(document.body);

    // cena a tocar no sentido do gesto (reach = quanto o gesto "alcança")
    const sceneFor = (dir, reach) => {
      const y = window.scrollY;
      for (const s of scenes()) {
        if (s.stops) {
          const lastStop = s.stops[s.stops.length - 1];
          if (dir > 0 && s.start - reach <= y && y < lastStop - 2) {
            return { s, to: s.stops.find((v) => v > y + 2) };
          }
          if (dir < 0 && s.stops[0] + 2 < y && y <= lastStop + reach) {
            return { s, to: [...s.stops].reverse().find((v) => v < y - 2) };
          }
          continue;
        }
        if (dir > 0 && s.start - reach <= y && y < s.end - 2) return { s, to: s.end };
        if (dir < 0 && s.start + 2 < y && y <= s.end + reach) return { s, to: s.start };
      }
      return null;
    };

    // ── reprodução de uma cena ──
    let playing = false;
    let playDir = 0;
    let playRaf = 0;
    let endedAt = -Infinity;
    const stopPlay = () => {
      cancelAnimationFrame(playRaf);
      playing = false;
    };
    const play = ({ s, to }) => {
      cancelSmooth();
      const from = window.scrollY;
      const dist = to - from;
      if (Math.abs(dist) < 2) return false;
      const full = s.end - s.start || 1;
      const dur = Math.max(450, s.dur * Math.min(1, Math.abs(dist) / full));
      const t0 = performance.now();
      playing = true;
      playDir = Math.sign(dist);
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: from + dist * easeInOut(k), behavior: "instant" });
        if (k < 1) playRaf = requestAnimationFrame(tick);
        else {
          playing = false;
          endedAt = performance.now();
          syncSmooth();
        }
      };
      playRaf = requestAnimationFrame(tick);
      return true;
    };

    // ── scroll suave da roda do rato (fora das cenas) ──
    let target = window.scrollY;
    let current = window.scrollY;
    let smoothRaf = 0;
    let last = 0;
    let smoothing = false;
    const syncSmooth = () => {
      target = current = window.scrollY;
    };
    const cancelSmooth = () => {
      if (smoothing) cancelAnimationFrame(smoothRaf);
      smoothing = false;
      last = 0;
    };
    const smoothFrame = (now) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = 1 - Math.pow(1 - EASE_PER_FRAME, dt / 16.7);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      // a meio do deslize pode chegar-se a uma cena: passa a tocá-la
      const dir = Math.sign(target - current);
      if (dir) {
        const hit = sceneFor(dir, Math.abs(target - current));
        if (hit && play(hit)) return;
      }
      if (current !== target) smoothRaf = requestAnimationFrame(smoothFrame);
      else cancelSmooth();
    };

    // ── distinguir gesto novo da inércia do trackpad ──
    // A inércia chega em eventos seguidos e cada vez mais fracos; um gesto novo
    // vem depois de uma pausa ou mais forte do que o evento anterior.
    let lastT = 0;
    let lastAbs = 0;
    let lastDir = 0;
    const isFresh = (abs, dir, now) => {
      const fresh = now - lastT > 140 || dir !== lastDir || abs > lastAbs * 1.4 + 2;
      lastT = now;
      lastAbs = abs;
      lastDir = dir;
      return fresh;
    };
    // rato com roda "aos dentes" (o trackpad manda valores pequenos e contínuos)
    const isMouseWheel = (e) =>
      e.deltaMode !== 0 || (Math.abs(e.wheelDeltaY || 0) >= 120 && Math.abs(e.wheelDeltaY) % 120 === 0);

    const blocked = (e) => e.ctrlKey || document.body.style.overflow === "hidden";

    const onWheel = (e) => {
      if (blocked(e) || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScroll(e.target, e.deltaY)) return;
      const now = performance.now();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vh() : 1;
      const delta = e.deltaY * unit;
      const dir = Math.sign(delta);
      if (!dir) return;
      const fresh = isFresh(Math.abs(delta), dir, now);

      if (playing) {
        if (dir === playDir) {
          e.preventDefault(); // já vai para lá
          return;
        }
        stopPlay(); // sentido contrário: o utilizador manda
        syncSmooth();
      } else if (!fresh && now - endedAt < INERTIA_MAX_MS) {
        e.preventDefault(); // resto da inércia do gesto que tocou a cena
        return;
      }

      const pending = smoothing ? target - window.scrollY : 0;
      const hit = sceneFor(dir, Math.abs(delta) + Math.abs(pending));
      if (hit) {
        e.preventDefault();
        play(hit);
        return;
      }
      if (!isMouseWheel(e)) {
        // trackpad: scroll do sistema
        if (smoothing) {
          cancelSmooth();
          syncSmooth();
        }
        return;
      }
      e.preventDefault();
      if (!smoothing) current = window.scrollY;
      target = Math.max(0, Math.min(max(), (smoothing ? target : window.scrollY) + delta));
      if (!smoothing) {
        smoothing = true;
        smoothRaf = requestAnimationFrame(smoothFrame);
      }
    };

    // teclado, barra de scroll e âncoras: mantém o deslize em dia
    const onScroll = () => {
      if (!playing && !smoothing) syncSmooth();
    };
    // um clique ou uma tecla interrompem o que estiver a andar
    const interrupt = () => {
      if (playing) stopPlay();
      if (smoothing) cancelSmooth();
      syncSmooth();
    };
    const onKey = (e) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) interrupt();
    };
    const onResize = () => (dirty = true);

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      stopPlay();
      cancelSmooth();
      ro.disconnect();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
