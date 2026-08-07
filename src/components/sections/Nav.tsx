"use client";

import { useState } from "react";
import { identity, navLinks } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cloud-400 bg-cloud-50/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a
          href="#hero"
          className="font-display text-lg font-bold tracking-tight text-ink-900 transition-colors hover:text-red-600"
        >
          {identity.initials}
          <span className="text-red-600">.dev</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-red-600"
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
          className="text-sm font-medium text-ink-900 transition-colors hover:text-red-600 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="flex flex-col gap-4 border-t border-cloud-400 bg-cloud-50 px-4 py-5 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-red-600"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
