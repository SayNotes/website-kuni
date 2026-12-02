"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { navLinks, WA_KONSULTASI } from "@/lib/data";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border border-garis bg-kertas/85 shadow-[0_8px_30px_-12px_rgb(22_19_74/0.25)] backdrop-blur-md"
            : "border border-transparent"
        }`}
        aria-label="Navigasi utama"
      >
        <a href="#" className="flex items-center gap-2" aria-label="Webkuni, ke atas">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-tinta-2 transition-colors hover:bg-kertas-2 hover:text-tinta"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={WA_KONSULTASI}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-tinta px-4 py-2.5 text-sm font-semibold text-kertas transition-colors hover:bg-kobalt sm:inline-block"
          >
            Konsultasi gratis
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-xl md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            <span className="relative block h-3.5 w-5">
              <motion.span
                className="absolute left-0 top-0 h-0.5 w-5 rounded bg-tinta"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-tinta"
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-garis bg-kertas p-3 shadow-xl md:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 font-medium hover:bg-kertas-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA_KONSULTASI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block rounded-xl bg-tinta px-4 py-3 text-center font-semibold text-kertas"
            >
              Konsultasi gratis
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
