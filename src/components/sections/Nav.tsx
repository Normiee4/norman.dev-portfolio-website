"use client";

import { useState } from "react";
import { identity, navLinks } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink-900 bg-cloud-50">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a
          href="#hero"
          className="font-pixel text-[10px] uppercase tracking-wider text-ink-900 transition-colors hover:text-coral-600"
        >
          {identity.initials}
          <span className="text-coral-500">.DEV</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-pixel text-[10px] uppercase text-ink-800 transition-colors hover:text-coral-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="font-pixel text-[10px] uppercase text-ink-900 transition-colors hover:text-coral-600 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="flex flex-col gap-4 border-t-[3px] border-ink-900 bg-cloud-50 px-4 py-5 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-pixel text-[10px] uppercase text-ink-800 transition-colors hover:text-coral-600"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
