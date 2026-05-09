"use client";

import React, { useState } from "react";
import { Search, Menu, X, Clock } from "lucide-react";

const navItems = [
  { href: "#about", label: "Our Heritage" },
  { href: "#departments", label: "Specialities" },
  { href: "#services", label: "Patient Care" },
  { href: "#doctors", label: "Find a Doctor" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-50">
      {/* Top line */}
      <div className="bg-[var(--medical-blue)] text-white/90 text-[11px] py-1.5">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> 24/7 Emergency</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline hover:text-white cursor-pointer transition-colors">Patients & Visitors</span>
            <span className="hidden md:inline hover:text-white cursor-pointer transition-colors">Careers</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-[var(--accent-gold)] font-medium">Aluva, Kerala</span>
            <span className="text-white/40">|</span>
            <span className="text-white/90">+91 484 262 5555</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container mx-auto px-4 lg:px-8">
        <div className="py-3 lg:py-4">
          <div className="rounded-3xl bg-white/95 border border-white/80 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center gap-3">
                <div className="w-36 h-16 rounded-2xl flex items-center justify-center">
                  <img
                    src="/carmel_dept/main_logo-1-scaled.webp"
                    alt="Carmel Hospital"
                    className="w-32 h-12 object-contain"
                  />
                </div>
              </div>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-[var(--medical-blue)] hover:bg-slate-100 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Actions */}
              <div className="hidden lg:flex items-center gap-3">
                <button className="text-slate-500 hover:text-[var(--medical-blue)] transition-colors p-2 rounded-full hover:bg-slate-100">
                  <Search className="w-5 h-5" />
                </button>
                <span className="px-3 py-1.5 rounded-full border border-red-100 bg-red-50 text-red-700 text-xs font-bold">
                  Emergency 1066
                </span>
                <a
                  href="#contact"
                  className="bg-[var(--medical-blue)] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-900 transition-all text-sm tracking-wide shadow-md shadow-blue-900/20"
                >
                  Contact Us
                </a>
              </div>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-700 hover:text-[var(--medical-blue)] transition-colors rounded-full hover:bg-slate-100"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-white/70 shadow-lg shadow-slate-900/10">
            <nav className="py-4 px-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3 px-4 text-slate-700 hover:text-[var(--medical-blue)] hover:bg-slate-50 rounded-xl transition-colors font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100 mt-4">
                <div className="flex items-center justify-between px-4">
                  <span className="text-sm text-red-700 font-semibold">Emergency 1066</span>
                  <a
                    href="#contact"
                    className="bg-[var(--medical-blue)] text-white px-5 py-2 rounded-full font-semibold transition-all text-sm shadow-md shadow-blue-900/20"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}