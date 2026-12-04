"use client";

import { Pause, Play } from "lucide-react";

/** Tombol kecil untuk menjeda/memutar animasi yang berjalan terus. */
export function TombolJeda({
  jeda,
  onToggle,
  label,
  className = "",
}: {
  jeda: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={jeda}
      aria-label={jeda ? `Putar ${label}` : `Jeda ${label}`}
      title={jeda ? "Putar animasi" : "Jeda animasi"}
      className={`grid size-8 place-items-center rounded-full bg-permukaan text-tinta shadow-kartu transition-colors hover:bg-kanvas ${className}`}
    >
      {jeda ? <Play className="size-3.5 translate-x-px" /> : <Pause className="size-3.5" />}
    </button>
  );
}
