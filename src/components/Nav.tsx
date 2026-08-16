"use client";

import { useState } from "react";
import { nav } from "@/lib/data";
import { AnnouncementBanner } from "./announcement-banner";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 inset-x-0 z-50">
    <AnnouncementBanner />
    <header className="border-b border-border bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-serif-display text-xl">
          DK
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full bg-gradient-gold text-black text-sm font-semibold px-5 py-2 glow-gold hover:opacity-90 transition-opacity"
        >
          Contact
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-white text-2xl leading-none"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-4 text-sm text-muted">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-full bg-gradient-gold text-black text-sm font-semibold px-5 py-2"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
    </div>
  );
}
