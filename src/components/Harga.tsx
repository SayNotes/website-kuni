"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { paket, waLink } from "@/lib/data";

type Tab = keyof typeof paket;
const tabs: Tab[] = ["Website", "Toko Online"];

export function Harga() {
  const [tab, setTab] = useState<Tab>("Website");

  return (
    <section id="harga" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            className="font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] md:text-5xl"
            style={{ fontVariationSettings: '"wdth" 90' }}
          >
            Paket yang pas untuk Anda.
          </h2>
          <p className="mt-4 max-w-md text-tinta-2">
            Bayar sekali untuk pengerjaan, tanpa biaya tersembunyi. Semua paket sudah responsif,
            pakai SSL, dan SEO dasar.
          </p>
        </div>

        <div className="inline-flex w-fit rounded-2xl bg-kertas-2 p-1.5" role="tablist" aria-label="Jenis paket">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className="relative rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              {tab === t && (
                <motion.span
                  layoutId="harga-tab"
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative ${tab === t ? "text-tinta" : "text-tinta-2"}`}>{t}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="mt-12 grid items-stretch gap-5 lg:grid-cols-3"
          initial="hidden"
          animate="show"
          exit="exit"
          variants={{
            show: { transition: { staggerChildren: 0.07 } },
            exit: { opacity: 0, transition: { duration: 0.15 } },
          }}
        >
          {paket[tab].map((p) => (
            <motion.article
              key={p.nama}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
              }}
              className={`relative flex flex-col rounded-3xl p-7 ${
                p.laris
                  ? "bg-tinta text-kertas lg:-my-4 lg:py-11"
                  : "border border-garis bg-white text-tinta"
              }`}
            >
              {p.laris && (
                <span className="absolute -top-3 left-7 rounded-full bg-kunyit px-3 py-1 text-xs font-bold text-tinta">
                  Paling laris
                </span>
              )}
              <h3 className="font-display text-2xl font-bold">{p.nama}</h3>
              <p className={`mt-2 text-sm ${p.laris ? "text-kertas/70" : "text-tinta-2"}`}>{p.desk}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight">{p.harga}</span>
                <span className={`text-sm ${p.laris ? "text-kertas/60" : "text-tinta-2"}`}>sekali bayar</span>
              </p>
              <ul className="mt-7 flex-1 space-y-3 text-sm">
                {p.fitur.map((f) => (
                  <li key={f} className="flex gap-3">
                    <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M5 10.5l3 3L15 6.5" stroke={p.laris ? "#f7b32b" : "#2f45ff"} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Halo Webkuni, saya tertarik paket ${p.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 rounded-2xl py-3.5 text-center font-semibold transition-colors ${
                  p.laris
                    ? "bg-kunyit text-tinta hover:bg-white"
                    : "border-2 border-tinta hover:bg-tinta hover:text-kertas"
                }`}
              >
                Pilih {p.nama}
              </a>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="mt-10 text-sm text-tinta-2">
        Biaya payment gateway dan perpanjangan domain tahun berikutnya dibayar langsung oleh klien.
      </p>
    </section>
  );
}
