"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { kategori, produk, waLink } from "@/lib/data";

export function Produk() {
  const [aktif, setAktif] = useState<(typeof kategori)[number]>("Semua");
  const list = aktif === "Semua" ? produk : produk.filter((p) => p.kategori === aktif);

  return (
    <section id="produk" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
        <h2
          className="font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] md:text-5xl"
          style={{ fontVariationSettings: '"wdth" 90' }}
        >
          Semua jenis website, satu tempat.
        </h2>
        <p className="max-w-md text-tinta-2 md:justify-self-end">
          Pilih yang paling dekat dengan bisnis Anda. Tidak ada yang pas? Kami buatkan sesuai
          kebutuhan.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
        {kategori.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={aktif === k}
            onClick={() => setAktif(k)}
            className="relative rounded-full border border-garis px-4 py-2 text-sm font-semibold transition-colors"
          >
            {aktif === k && (
              <motion.span
                layoutId="kategori-pill"
                className="absolute inset-0 rounded-full bg-kobalt"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className={`relative ${aktif === k ? "text-white" : "text-tinta-2"}`}>{k}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-8 grid border-t border-garis md:grid-cols-2 md:gap-x-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.li
              key={p.nama}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.3 }}
              className="group border-b border-garis"
            >
              <a
                href={waLink(`Halo Webkuni, saya tertarik dibuatkan ${p.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-baseline justify-between gap-6 py-5"
              >
                <span>
                  <span className="block font-display text-xl font-bold transition-colors group-hover:text-kobalt">
                    {p.nama}
                  </span>
                  <span className="mt-1 block text-sm text-tinta-2">{p.desk}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-xs text-tinta-2">mulai</span>
                  <span className="block font-display text-lg font-bold">{p.harga}</span>
                </span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
