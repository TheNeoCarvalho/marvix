"use client";

import { useState, useEffect } from "react";
import { Logo } from "./logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      // reading progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, scrollProgress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#pilares", label: "Pilares" },
    { href: "#servicos", label: "Serviços" },
    { href: "#processo", label: "Processo" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#04132f]/85 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[14px]"
          : ""
      }`}
    >
      <div className="w-[min(1140px,92%)] mx-auto">
        <nav className="flex items-center justify-between h-[76px]">
          <a href="#" className="flex items-center gap-2.5 no-underline" aria-label="Marvix — página inicial">
            <Logo />
            <span className="text-[1.35rem] font-bold tracking-tight text-white">Marvix</span>
          </a>

          <ul
            data-mobile-menu
            className={`max-md:fixed max-md:inset-x-0 max-md:top-[76px] max-md:flex-col max-md:items-start max-md:bg-[#04132f] max-md:px-[6%] max-md:py-7 max-md:gap-5 flex md:items-center md:gap-8 list-none transition-transform duration-300 ${
              menuOpen ? "max-md:translate-y-0" : "max-md:-translate-y-[130%]"
            }`}
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/70 hover:text-white text-[0.92rem] font-medium transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.88rem] font-semibold bg-marvix-green text-marvix-navy-deep shadow-[0_8px_24px_rgba(82,181,117,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(82,181,117,0.45)] transition-all"
          >
            Fale conosco
          </a>

          <button
            className="md:hidden bg-transparent border-0 p-1 cursor-pointer"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((s) => !s)}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </div>

      {/* scroll progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-marvix-green to-marvix-blue transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </div>
    </header>
  );
}
