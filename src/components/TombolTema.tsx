"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/** Skrip kecil di <head> agar tema terpasang sebelum halaman tampil (tanpa kedip). */
export const SKRIP_TEMA = `try{var t=localStorage.getItem("tema");if(t==="gelap"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

function langganan(cb: () => void) {
  const pengamat = new MutationObserver(cb);
  pengamat.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => pengamat.disconnect();
}

const ambilGelap = () => document.documentElement.classList.contains("dark");

export function TombolTema({ className = "" }: { className?: string }) {
  const gelap = useSyncExternalStore(langganan, ambilGelap, () => false);

  function ganti() {
    const berikut = !gelap;
    document.documentElement.classList.toggle("dark", berikut);
    try {
      localStorage.setItem("tema", berikut ? "gelap" : "terang");
    } catch {}
  }

  const label = gelap ? "Ganti ke mode terang" : "Ganti ke mode gelap";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={ganti}
          aria-label={label}
          className={`grid size-9 place-items-center rounded-[10px] text-redup transition-colors hover:bg-kanvas hover:text-tinta ${className}`}
        >
          {gelap ? <Sun className="size-[17px]" /> : <Moon className="size-[17px]" />}
        </button>
      </TooltipTrigger>
      <TooltipContent>{gelap ? "Mode terang" : "Mode gelap"}</TooltipContent>
    </Tooltip>
  );
}
