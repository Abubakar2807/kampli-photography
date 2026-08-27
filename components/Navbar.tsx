"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        
        {/* Logo */}
        <a
          href="/"
          className="group relative z-50 text-white"
        >
          <div className="text-lg font-medium tracking-[0.25em]">
            KAMPLI
          </div>

          <div className="text-[9px] tracking-[0.45em] text-white/60">
            STORIES
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-white/80 transition hover:text-white"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#book"
            className="group flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm text-white transition hover:bg-white hover:text-black"
          >
            Book a Shoot
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="relative z-50 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex min-h-screen flex-col items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-light text-white transition hover:text-white/60"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#book"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 rounded-full bg-white px-7 py-3 text-sm font-medium text-black"
            >
              Book a Shoot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}