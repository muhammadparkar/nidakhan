"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CloseIcon, MenuIcon } from "./icons";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Smile Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  const dark = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-4 sm:top-4">
      <div className="mx-auto max-w-6xl">
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            dark
              ? "border-navy-deep/10 bg-white/90 shadow-lg shadow-navy-deep/10 backdrop-blur-md"
              : "border-white/15 bg-white/10 backdrop-blur-md"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <Logo variant={dark ? "navy" : "white"} className="shrink-0" />
            <span
              className={`font-display text-lg font-semibold tracking-wide transition-colors ${
                dark ? "text-navy-deep" : "text-white"
              }`}
            >
              Dr. Nida Khan
            </span>
          </a>

          <nav
            className={`hidden items-center gap-1 text-sm font-medium lg:flex ${
              dark ? "text-navy-deep/70" : "text-white/80"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${
                  dark
                    ? "hover:bg-navy-deep/5 hover:text-navy-deep"
                    : "hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden rounded-full bg-sand px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-sand-strong sm:inline-flex"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
                dark
                  ? "text-navy-deep hover:bg-navy/10"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`mt-2 overflow-hidden rounded-2xl border border-navy-deep/10 bg-white/95 shadow-lg shadow-navy-deep/10 backdrop-blur-md transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 p-3 font-mono text-sm uppercase tracking-[0.12em] text-navy-deep/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 transition-colors hover:bg-navy/5 hover:text-navy-deep"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl bg-sand px-4 py-3 text-center font-semibold text-navy-deep transition-colors hover:bg-sand-strong"
            >
              Book Now
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
