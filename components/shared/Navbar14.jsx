"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LOCKED_LINKS } from "@/lib/locked";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { img as rimg } from "@/lib/img";

function useNavbar() {
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isPastHero = false;
  // topo em vídeo (data-hide-nav): enquanto se está nele, a barra fica sem fundo
  const [overHero, setOverHero] = useState(false);
  const [heroTone, setHeroTone] = useState("dark");
  const [hasFilm, setHasFilm] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLoading, setShowLoading] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setIsDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      // o topo visível (no telemóvel e no computador são secções diferentes)
      const h = [...document.querySelectorAll("[data-hide-nav]")].find((el) => el.getClientRects().length > 0);
      setHasFilm(!!h);
      setOverHero(!!h && window.scrollY <= 24 && h.getBoundingClientRect().bottom > 72);
      setHeroTone(h && h.dataset.hideNav === "light" ? "light" : "dark");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t = setInterval(onScroll, 500);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearInterval(t);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoading(false), 1700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleClickOutside = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        buttonRef.current && !buttonRef.current.contains(e.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    menuRef,
    buttonRef,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isDropdownOpen,
    setIsDropdownOpen,
    isPastHero,
    overHero,
    heroTone,
    hasFilm,
    isScrolled,
    showLoading,
    isDesktop,
  };
}

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/oportunidades", label: "Comprar" },
  { href: "/lista-vip", label: "Lista VIP" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/equipe", label: "Equipa" },
];

// cadeado pequeno para as páginas bloqueadas
const Lock = ({ className = "" }) => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <rect x="5" y="11" width="14" height="9" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const dropdownLinks = [
  { href: "/vender-casa", label: "Vender por zona" },
  { href: "/comprar-casa", label: "Comprar por zona" },
  { href: "/guias", label: "Guias" },
  { href: "/depoimentos", label: "Transparência" },
  { href: "/perguntas-frequentes", label: "Perguntas" },
  { href: "/equipe#contacto", label: "Contacto" },
];

export function Navbar14() {
  const pathname = usePathname();
  const nav = useNavbar();
  // Texto claro só com o menu móvel aberto (gaveta escura).
  // O site é branco (estilo MONO) no computador e no telemóvel: logo escuro.
  // todas as páginas seguem o design MONO da página inicial
  const isMono = true;
  // por cima do vídeo: logótipo e texto a branco, sem fundo
  const lightOver = nav.overHero && nav.heroTone === "light" && !nav.isMobileMenuOpen;
  const clearOver = nav.overHero && !nav.isMobileMenuOpen;
  const isHomepage = nav.isMobileMenuOpen || lightOver;

  // Dynamic colors depending on whether we are on the homepage (light-on-dark/sky) or a subpage (dark-on-light)
  const textColorClass = isHomepage
    ? "text-white hover:text-white/70"
    : isMono
      ? "text-neutral-600 hover:text-black"
      : "text-[#4E3D33] hover:text-[#4E3D33]/70";
  const activeColorClass = lightOver ? "text-white" : isMono ? "text-black" : "text-gold";
  // todas as páginas têm o formulário (modal): abre-o sem sair da página
  const openSeller = (e) => {
    e.preventDefault();
    nav.setIsMobileMenuOpen(false);
    window.dispatchEvent(new Event("open-investment-form"));
  };

  return (
    <>
      {/* Loading line — appears once on page load */}
      {nav.showLoading && <div className="loading-line" aria-hidden="true" />}

      <motion.header
        className={`fixed inset-x-0 top-0 z-[1000] transition-[background-color,box-shadow] duration-300 ${
          // a altura do menu nunca muda (só a cor): o logótipo fica parado e nada treme
          nav.isMobileMenuOpen
            ? (isMono ? "bg-white py-2" : "bg-[#2A2129] py-2")
            : clearOver
              ? "bg-transparent py-2"
              : nav.isScrolled
              ? (isMono ? "bg-white/[0.97] py-2 shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-[#F5F0EA] py-2 shadow-[0_1px_0_rgba(76,61,74,0.08)]")
              : "bg-transparent py-2"
        } ${
          nav.isPastHero ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isMono
            ? clearOver
              ? "lg:!py-0"
              : "lg:border-b lg:border-black/[0.07] lg:!bg-white/[0.96] lg:!py-0 lg:backdrop-blur-md"
            : ""
        }`}
        style={isMono ? { fontFamily: "var(--font-sans), system-ui, sans-serif" } : undefined}
        data-nav-header
        data-menu-open={nav.isMobileMenuOpen ? "true" : "false"}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: nav.isPastHero ? 0 : 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* linha de progresso do scroll (animação do próprio browser) */}
        <span aria-hidden="true" className="q-progress pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#221A16]/70" />
        <div className={`relative mx-auto flex h-[56px] max-w-[1400px] items-center justify-between px-4 md:h-[64px] md:px-[5vw] ${isMono ? "lg:h-[72px]" : ""}`}>

          {/* Inline SVG Logo with dynamic fill to match page background */}
          <Link href="/" className="flex shrink-0 items-center overflow-visible">
            <img
              data-nav-logo
              src={isHomepage ? "/logo/qamar-logo-light.webp" : "/logo/qamar-logo-dark.webp"}
              decoding="async"
              alt="Qamar Properties"
              width={912}
              height={144}
              className={`h-7 w-auto translate-y-[9%] transition-opacity duration-300 md:h-10 ${isMono ? "lg:h-6 xl:h-8" : ""} ${pathname === "/" && !nav.isMobileMenuOpen && !nav.hasFilm ? "q-navlogo" : ""}`}
            />
          </Link>

          {/* Navegação (computador): todos os itens com a mesma altura e a mesma linha de base */}
          <nav className="mx-3 hidden h-full items-center gap-4 lg:flex xl:mx-6 xl:gap-6 2xl:gap-9" aria-label="Principal">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group inline-flex h-10 items-center whitespace-nowrap text-[11px] font-medium uppercase leading-none tracking-[0.18em] transition-colors duration-300 ${isActive ? activeColorClass : textColorClass}`}
                >
                  <span className="nav-slide" data-text={label}>
                    <span>{label}</span>
                  </span>
                </Link>
              );
            })}

            {/* Recursos (menu) */}
            <div className="relative h-10" onMouseEnter={() => nav.setIsDropdownOpen(true)} onMouseLeave={() => nav.setIsDropdownOpen(false)}>
              <button
                type="button"
                aria-expanded={nav.isDropdownOpen}
                onClick={() => nav.setIsDropdownOpen((v) => !v)}
                className={`inline-flex h-10 items-center gap-2 text-[11px] font-medium uppercase leading-none tracking-[0.18em] transition-colors duration-300 ${textColorClass}`}
              >
                <span className="nav-slide" data-text="Recursos">
                  <span>Recursos</span>
                </span>
                <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true" className={`transition-transform duration-300 ${nav.isDropdownOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              <AnimatePresence>
                {nav.isDropdownOpen && (
                  <motion.nav
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full min-w-[300px] -translate-x-1/2 border border-black/[0.07] bg-white p-2 shadow-[0_24px_60px_rgba(0,0,0,0.10)]"
                  >
                    {dropdownLinks.map(({ href, label }) => {
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={href}
                          href={href}
                          className={`block px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                            isActive ? "bg-neutral-100 text-[#221A16]" : "text-neutral-600 hover:bg-neutral-50 hover:text-[#221A16]"
                          }`}
                        >
                          {label}
                        </Link>
                      );
                    })}
                    {/* páginas reservadas: abrem o ecrã da palavra-passe (a Lista VIP está no menu principal) */}
                    {LOCKED_LINKS.filter((x) => x.locked).map(({ href, label, locked }) => (
                      <Link
                        key={href}
                        href={href}
                        title={locked ? "Acesso reservado: pede palavra-passe" : undefined}
                        className="flex items-center justify-between gap-3 whitespace-nowrap px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-[#221A16]"
                      >
                        <span className="flex items-center gap-2">
                          {locked && <Lock />}
                          {label}
                        </span>
                        <span className="text-[9px] tracking-[0.2em] text-neutral-400">{locked ? "Reservado" : "Inscrição"}</span>
                      </Link>
                    ))}
                  </motion.nav>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Ações (computador): Contacto + Vender a minha casa */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-contact"))}
              aria-label="Contacto"
              className={`inline-flex h-10 items-center gap-2 px-3 text-[11px] font-medium uppercase leading-none tracking-[0.18em] transition-colors duration-300 ${textColorClass}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <span className="hidden xl:inline">Contacto</span>
            </button>
            <Link
              href="/#formulario"
              onClick={openSeller}
              className={`btn-lux btn-lux--no-arrow min-h-[40px] px-5 text-[10px] btn-lux--rose`}
            >
              <span className="xl:hidden">Vender casa</span>
              <span className="hidden xl:inline">Vender a minha casa</span>
            </Link>
          </div>

          {/* Contacto (telemóvel e tablet) */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-contact"))}
            aria-label="Contacto"
            className={`ml-auto mr-1 flex size-11 items-center justify-center transition-colors duration-300 lg:hidden ${lightOver ? "text-white" : "text-[#221A16]"}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Hamburger menu icon */}
          <button
            ref={nav.buttonRef}
            onClick={() => nav.setIsMobileMenuOpen((p) => !p)}
            className="-mr-2 flex size-11 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className={`h-px w-6 transition-colors duration-300 ${
                  lightOver ? "bg-white" : isMono ? "bg-[#221A16]" : isHomepage ? "bg-cream" : "bg-[#4E3D33]"
                }`}
                animate={
                  nav.isMobileMenuOpen
                    ? i === 0 ? { rotate: 45, y: 6 }
                      : i === 1 ? { opacity: 0 }
                        : { rotate: -45, y: -6 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.25 }}
              />
            ))}
          </button>
        </div>

        {/* Mobile menu (dark drawer layout) */}
        <AnimatePresence>
          {nav.isMobileMenuOpen && (
            <motion.div
              ref={nav.menuRef}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={isMono ? "overflow-hidden border-t border-neutral-200 bg-white" : "overflow-hidden border-t border-white/10 bg-[#4E3D33]/95 backdrop-blur-md"}
            >
              <nav className="flex flex-col px-6 py-4">
                {[...navLinks, ...dropdownLinks].map(({ href, label }) => {
                  const isActive = pathname === href;
                  return (
                    <Link
                      key={href + label}
                      href={href}
                      className={
                        isMono
                          ? `border-b border-neutral-200 py-4 text-[17px] font-medium tracking-[-0.01em] last:border-0 ${isActive ? "text-[#221A16]" : "text-neutral-600"}`
                          : `border-b border-white/10 py-4 font-body text-base font-medium last:border-0 hover:text-gold ${isActive ? "text-gold font-semibold" : "text-cream/80"}`
                      }
                      onClick={() => nav.setIsMobileMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  );
                })}
                {LOCKED_LINKS.filter((x) => x.locked).map(({ href, label, locked }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => nav.setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between border-b border-neutral-200 py-4 text-[17px] font-medium tracking-[-0.01em] text-neutral-600 last:border-0"
                  >
                    <span className="flex items-center gap-2.5">
                      {locked && <Lock />}
                      {label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">{locked ? "Reservado" : "Inscrição"}</span>
                  </Link>
                ))}
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href="/oportunidades#formulario-comprador"
                    className={`btn-lux w-full ${isMono ? "btn-lux--ghost-dark" : "btn-lux--ghost-light"}`}
                    onClick={() => nav.setIsMobileMenuOpen(false)}
                  >
                    Sou comprador
                  </Link>
                  <Link
                    href="/#formulario"
                    className="btn-lux btn-lux--rose w-full"
                    onClick={(e) => {
                      e.preventDefault();
                      nav.setIsMobileMenuOpen(false);
                      window.dispatchEvent(new Event("open-investment-form"));
                    }}
                  >
                    Vender a minha casa
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
