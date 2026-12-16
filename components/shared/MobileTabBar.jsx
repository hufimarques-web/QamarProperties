"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Barra de navegação inferior só para telemóvel (inspirada na Emaar).
// Aparece depois de passar o topo da página.

const WHATSAPP = "https://wa.me/351967708397";

function Icon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>
      );
    case "sell":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.6 0-2.6.8-2.6 2 0 2.8 5.4 1.3 5.4 4.1 0 1.2-1.1 2-2.7 2-1.2 0-2.2-.5-2.8-1.3" />
        </svg>
      );
    case "buy":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      );
    case "faq":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.6" />
          <path d="M12 17.2v.1" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5 5 16.1A8.4 8.4 0 1 1 20.5 11.6Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function MobileTabBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // aparece depois do topo; esconde-se ao descer (mais ecrã para a página) e volta ao subir
    let last = window.scrollY;
    let acc = 0;
    let shown = false;
    // secções presas ao ecrã (cartões que deslizam): a barra sai, para não tapar o texto dos cartões
    const pinned = () =>
      [...document.querySelectorAll(".q-pin")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 60 && r.bottom > window.innerHeight - 60;
      }) ||
      // e por cima do vídeo de apresentação
      [...document.querySelectorAll(".q-nodock")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.75;
      });
    const onScroll = () => {
      const y = window.scrollY;
      const threshold = pathname === "/" ? window.innerHeight * 0.9 : 120;
      const dy = y - last;
      last = y;
      acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
      let next = shown;
      if (y < threshold || pinned()) next = false;
      else if (acc < -24) next = true;
      else if (acc > 48) next = false;
      else if (!shown && y >= threshold && dy === 0) next = true;
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) next = true;
      if (next !== shown) {
        shown = next;
        setVisible(next);
      }
    };
    // ao parar de fazer scroll, a barra volta sempre
    let idle;
    const onScrollIdle = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        const threshold = pathname === "/" ? window.innerHeight * 0.9 : 120;
        if (window.scrollY >= threshold && !shown && !pinned()) {
          shown = true;
          setVisible(true);
        }
      }, 650);
    };
    const handler = () => {
      onScroll();
      onScrollIdle();
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", handler);
    };
  }, [pathname]);

  const openSellerForm = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(new Event("open-investment-form"));
    }
  };

  const items = [
    { key: "home", label: "Início", href: "/", icon: "home", active: pathname === "/" },
    { key: "buy", label: "Comprar", href: "/oportunidades", icon: "buy", active: pathname === "/oportunidades" },
    { key: "sell", label: "Vender", href: "/#formulario", icon: "sell", onClick: openSellerForm, main: true },
    { key: "faq", label: "Perguntas", href: "/perguntas-frequentes", icon: "faq", active: pathname === "/perguntas-frequentes" },
    { key: "chat", label: "WhatsApp", href: WHATSAPP, icon: "chat", external: true },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Navegação rápida"
          className="fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom))] z-[990] md:hidden"
          style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
          initial={{ y: 110, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 110, opacity: 0, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.8 }}
        >
          <ul className="grid h-[64px] grid-cols-5 items-center rounded-[26px] border border-white/10 bg-[#221A16]/85 px-1.5 shadow-[0_18px_50px_-12px_rgba(34,26,22,0.7)] backdrop-blur-xl backdrop-saturate-150">
            {items.map((item) => {
              const content = item.main ? (
                <span className="flex flex-col items-center gap-1">
                  <span className="relative flex size-[42px] items-center justify-center q-flow rounded-full bg-gradient-to-br from-[#6B5344] via-[#3A2D26] to-[#221A16] text-[#F5F0EA] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.8)] ring-1 ring-[#D2A98A]/70 transition-transform duration-200 active:scale-90">
                    <Icon name={item.icon} />
                  </span>
                  <span className="text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#E4BA9E]">{item.label}</span>
                </span>
              ) : (
                <span
                  className={`relative flex h-[52px] min-w-0 flex-col items-center justify-center gap-1 rounded-[20px] text-[9.5px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 active:scale-95 ${
                    item.active ? "text-[#F5F0EA]" : "text-[#A89482] active:text-[#F5F0EA]"
                  }`}
                >
                  {item.active && (
                    <motion.span
                      layoutId="tabbar-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[20px] bg-white/[0.09]"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="relative">
                    <Icon name={item.icon} />
                  </span>
                  <span className="relative">{item.label}</span>
                </span>
              );
              return (
                <li key={item.key} className="flex justify-center px-0.5">
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="w-full">
                      {content}
                    </a>
                  ) : (
                    <Link href={item.href} onClick={item.onClick} aria-current={item.active ? "page" : undefined} className="w-full">
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
