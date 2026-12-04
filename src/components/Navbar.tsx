"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Search } from "lucide-react";
import { navLinks, WA_KONSULTASI } from "@/lib/data";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useCommandMenu } from "./CommandMenu";
import { Logo } from "./Logo";
import { TombolTema } from "./TombolTema";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const { open: openSearch } = useCommandMenu();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
        className={`mx-auto flex items-center justify-between rounded-2xl px-4 py-2.5 ${
          scrolled
            ? "max-w-3xl bg-permukaan/95 shadow-[0_0_0_0.5px_rgb(16_24_40/0.12),0_8px_24px_-12px_rgb(16_24_40/0.25)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_8px_24px_-12px_rgb(0_0_0/0.6)]"
            : "max-w-6xl bg-transparent"
        }`}
        aria-label="Navigasi utama"
      >
        <a href="#" aria-label="Webkuni, ke atas">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-[15px] text-redup transition-colors hover:text-tinta"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={openSearch}
                className="hidden size-9 place-items-center rounded-[10px] text-redup transition-colors hover:bg-kanvas hover:text-tinta md:grid"
                aria-label="Cari (Ctrl+K)"
              >
                <Search className="size-[17px]" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              Cari <kbd className="ml-1 font-sans opacity-70">Ctrl K</kbd>
            </TooltipContent>
          </Tooltip>
          <TombolTema />
          <a
            href={WA_KONSULTASI}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-[10px] bg-tinta px-4 text-[14px] font-medium text-kanvas shadow-tombol transition-colors hover:opacity-90 sm:inline-flex"
          >
            Konsultasi
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-xl md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            <span className="relative block h-3 w-5">
              <motion.span
                className="absolute top-0 left-0 h-[1.5px] w-5 rounded bg-tinta"
                animate={open ? { rotate: 45, y: 5.25 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-[1.5px] w-5 rounded bg-tinta"
                animate={open ? { rotate: -45, y: -5.25 } : { rotate: 0, y: 0 }}
              />
            </span>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-3xl rounded-2xl bg-permukaan p-2 shadow-jendela md:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-[15px] hover:bg-kanvas"
              >
                {l.label}
              </a>
            ))}
            <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer" className="tombol-utama mt-1 w-full">
              Konsultasi via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
