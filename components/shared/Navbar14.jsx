"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { RxChevronDown } from "react-icons/rx";
import { img as rimg } from "@/lib/img";

function useNavbar() {
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isPastHero = false;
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
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    isScrolled,
    showLoading,
    isDesktop,
  };
}

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/oportunidades", label: "Comprar" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/equipe", label: "Equipa" },
];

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
  const isHomepage = nav.isMobileMenuOpen;

  // Dynamic colors depending on whether we are on the homepage (light-on-dark/sky) or a subpage (dark-on-light)
  const textColorClass = isHomepage
    ? "text-white hover:text-white/70"
    : isMono
      ? "text-neutral-500 hover:text-black"
      : "text-[#4C3D4A] hover:text-[#4C3D4A]/70";
  const activeColorClass = isMono ? "text-black" : "text-gold";
  // todas as páginas têm o formulário (modal): abre-o sem sair da página
  const openSeller = (e) => {
    e.preventDefault();
    nav.setIsMobileMenuOpen(false);
    window.dispatchEvent(new Event("open-investment-form"));
  };
  const iconColor = isHomepage ? "text-white" : "text-[#4C3D4A]";

  return (
    <>
      {/* Loading line — appears once on page load */}
      {nav.showLoading && <div className="loading-line" aria-hidden="true" />}

      <motion.header
        className={`fixed inset-x-0 top-0 z-[1000] transition-[background-color,box-shadow] duration-300 ${
          // a altura do menu nunca muda (só a cor): o logótipo fica parado e nada treme
          nav.isMobileMenuOpen
            ? (isMono ? "bg-white py-2" : "bg-[#2A2129] py-2")
            : nav.isScrolled
              ? (isMono ? "bg-white/[0.97] py-2 shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-[#F5F2ED] py-2 shadow-[0_1px_0_rgba(76,61,74,0.08)]")
              : "bg-transparent py-2"
        } ${
          nav.isPastHero ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isMono
            ? "lg:border-b lg:border-black/[0.07] lg:!bg-white/[0.96] lg:!py-0 lg:backdrop-blur-md"
            : ""
        }`}
        style={isMono ? { fontFamily: "var(--font-sans), system-ui, sans-serif" } : undefined}
        data-nav-header
        data-menu-open={nav.isMobileMenuOpen ? "true" : "false"}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: nav.isPastHero ? 0 : 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={`relative mx-auto flex h-[56px] max-w-[1400px] items-center justify-between px-4 md:h-[64px] md:px-[5vw] ${isMono ? "lg:h-[72px]" : ""}`}>

          {/* Inline SVG Logo with dynamic fill to match page background */}
          <Link href="/" className="flex items-center overflow-visible">
            <img
              data-nav-logo
              {...rimg(isHomepage ? "/logo/qamar-logo-light.webp" : "/logo/qamar-logo-dark.webp")}
              alt="Qamar Properties"
              width={912}
              height={144}
              className={`h-7 w-auto translate-y-[9%] transition-opacity duration-300 md:h-10 ${isMono ? "lg:h-8" : ""} ${pathname === "/" && !nav.isMobileMenuOpen ? "q-navlogo" : ""}`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className={`hidden items-center lg:flex ${isMono ? "gap-8" : "gap-10"}`}>
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  data-text={label}
                  className={`nav-slide ${isMono ? "text-[11px] font-medium uppercase tracking-[0.18em]" : "font-body text-base tracking-wide font-medium"} transition-colors duration-300 ${
                    isActive ? activeColorClass : textColorClass
                  }`}
                >
                  <span>{label}</span>
                </Link>
              );
            })}

            {/* Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => nav.setIsDropdownOpen(true)}
              onMouseLeave={() => nav.setIsDropdownOpen(false)}
            >
              <button
                data-text="Recursos"
                className={`nav-slide flex items-center gap-1.5 ${isMono ? "text-[11px] font-medium uppercase tracking-[0.18em]" : "font-body text-base tracking-wide font-medium"} transition-colors duration-300 ${textColorClass}`}
              >
                <span>Recursos</span>
                <motion.span
                  animate={{ rotate: nav.isDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-0.5"
                >
                  <RxChevronDown className={`size-3.5 ${iconColor}`} />
                </motion.span>
              </button>
              <AnimatePresence>
                {nav.isDropdownOpen && (
                  <motion.nav
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-3 min-w-[220px] border border-black/[0.07] bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                  >
                    {dropdownLinks.map(({ href, label }) => {
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={href}
                          href={href}
                          className={`block px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                            isActive ? "bg-neutral-100 text-[#0A0A0A]" : "text-neutral-600 hover:bg-neutral-50 hover:text-[#0A0A0A]"
                          }`}
                        >
                          {label}
                        </Link>
                      );
                    })}
                  </motion.nav>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* CTA — rounded pill */}
          <div className="hidden items-center gap-6 lg:flex">
            <a href="tel:+351967708397" className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${textColorClass}`}>
              +351 967 708 397
            </a>
            <Link
              href="/oportunidades#formulario-comprador"
              className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${textColorClass}`}
            >
              Sou comprador
            </Link>
            <Link
              href="/#formulario"
              onClick={openSeller}
              className={`btn-lux btn-lux--no-arrow min-h-[40px] px-5 text-[10px] ${isHomepage ? "btn-lux--ghost-light" : "btn-lux--ghost-dark"}`}
            >
              Vender a minha casa
            </Link>
          </div>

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
                  isMono ? "bg-[#0A0A0A]" : isHomepage ? "bg-cream" : "bg-[#4C3D4A]"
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
              className={isMono ? "overflow-hidden border-t border-neutral-200 bg-white" : "overflow-hidden border-t border-white/10 bg-[#4C3D4A]/95 backdrop-blur-md"}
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
                          ? `border-b border-neutral-200 py-4 text-[17px] font-medium tracking-[-0.01em] last:border-0 ${isActive ? "text-[#0A0A0A]" : "text-neutral-500"}`
                          : `border-b border-white/10 py-4 font-body text-base font-medium last:border-0 hover:text-gold ${isActive ? "text-gold font-semibold" : "text-cream/80"}`
                      }
                      onClick={() => nav.setIsMobileMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  );
                })}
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
                    className={`btn-lux w-full ${isMono ? "btn-lux--solid-dark" : "btn-lux--solid-light"}`}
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
