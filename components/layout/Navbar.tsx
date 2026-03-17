"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, Calendar } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Speisekarte", href: "#speisekarte" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Galerie", href: "#galerie" },
  { label: "Bewertungen", href: "#bewertungen" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-white/95 backdrop-blur-sm border-b border-stone-100"
      }`}
    >
      <div className="container-xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">BV</span>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-stone-900 font-serif-display">
                {SITE_CONFIG.restaurantName}
              </div>
              <div className="text-xs text-stone-400">{SITE_CONFIG.restaurantType}</div>
            </div>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-600 hover:text-brand-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-1.5 text-sm text-stone-600 hover:text-brand-700"
            >
              <Phone size={14} />
              {SITE_CONFIG.phone}
            </a>
            <Button href="#reservierung" size="sm">
              <Calendar size={14} />
              Reservieren
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-3 px-3 rounded-lg text-stone-700 hover:bg-stone-50 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-stone-100 font-semibold text-stone-700"
            >
              <Phone size={16} />
              {SITE_CONFIG.phone}
            </a>
            <Button href="#reservierung" className="w-full justify-center">
              <Calendar size={16} />
              Tisch reservieren
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
