"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Search } from "lucide-react";
import { navLinks, WA_KONSULTASI } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useCommandMenu } from "./CommandMenu";
import { WaIcon } from "./Hero";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const { open: openSearch } = useCommandMenu();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        className={`mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-4 rounded-full border px-2 py-2 pl-5 transition-[background-color,border-color,box-shadow] duration-300 md:grid-cols-[1fr_auto_1fr] ${
          scrolled
            ? "border-garis bg-white/95 shadow-[0_12px_32px_-16px_rgb(10_31_56/0.25)]"
            : "border-garis/70 bg-white/70"
        }`}
        aria-label="Navigasi utama"
      >
        <a href="#" className="flex items-center" aria-label="Webkuni, ke atas">
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-tinta-2 transition-colors hover:bg-kertas-2 hover:text-tinta"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="hidden rounded-full md:inline-flex" onClick={openSearch} aria-label="Cari (Ctrl+K)">
                <Search className="size-[18px]" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Cari <kbd className="ml-1 font-sans opacity-70">Ctrl K</kbd>
            </TooltipContent>
          </Tooltip>
          <Button asChild className="hidden rounded-full sm:inline-flex">
            <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer">
              Chat WhatsApp
            </a>
          </Button>

          {/* Mobile: menu sebagai bottom drawer (Vaul) */}
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full md:hidden" aria-label="Buka menu">
                <Menu className="size-5" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-white">
              <DrawerHeader className="text-left">
                <DrawerTitle className="font-display text-lg">Menu</DrawerTitle>
                <DrawerDescription>Lompat ke bagian halaman atau mulai konsultasi.</DrawerDescription>
              </DrawerHeader>
              <div className="px-4 pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setTimeout(openSearch, 250);
                  }}
                  className="mb-2 flex h-12 w-full items-center gap-3 rounded-xl border border-garis bg-kertas px-4 text-left text-tinta-2"
                >
                  <Search className="size-4" aria-hidden="true" />
                  Cari jenis website…
                </button>
                {navLinks.map((l) => (
                  <DrawerClose asChild key={l.href}>
                    <a
                      href={l.href}
                      className="flex h-13 items-center border-b border-garis font-display text-lg font-semibold text-tinta last:border-0"
                    >
                      {l.label}
                    </a>
                  </DrawerClose>
                ))}
              </div>
              <div className="p-4 pt-2">
                <Button asChild size="lg" className="w-full">
                  <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer">
                    <WaIcon />
                    Konsultasi gratis via WhatsApp
                  </a>
                </Button>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </nav>
    </header>
  );
}
