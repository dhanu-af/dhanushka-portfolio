"use client";

import { useEffect, useState } from "react";
import { cvPath, nav, person } from "@/lib/data";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#top" className="font-display text-xl whitespace-nowrap" onClick={() => setOpen(false)}>
          {person.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-soft lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-gold">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gold px-5 py-2 font-semibold text-background transition-colors hover:bg-foreground"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 px-3 py-3 text-sm font-medium lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line px-6 pt-2 pb-6 lg:hidden"
      >
        {[...nav, { label: "Contact", href: "#contact" }].map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="block border-b border-line py-4 font-display text-2xl"
          >
            {item.label}
          </a>
        ))}
        <a href={cvPath} download className="mt-5 block py-2 font-medium text-gold">
          Download CV (PDF)
        </a>
      </nav>
    </header>
  );
}
