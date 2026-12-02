"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { paket, waLink } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/ui/border-beam";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatedNumber, rupiahRingkas } from "./AnimatedNumber";
import { SectionTitle } from "./SectionTitle";

type Tab = keyof typeof paket;
const tabs: Tab[] = ["Website", "Toko Online"];

export function Harga() {
  const [tab, setTab] = useState<Tab>("Website");

  return (
    <section id="harga" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionTitle eyebrow="Harga" desc="Sekali bayar, tanpa biaya tersembunyi.">
        Harga jelas dari awal.
      </SectionTitle>

      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="mt-10 items-center gap-12">
        <TabsList aria-label="Jenis paket" className="h-12 rounded-full bg-white p-1.5 ring-1 ring-garis">
          {tabs.map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              className="h-full rounded-full px-6 text-sm font-semibold text-tinta-2 data-active:bg-kobalt data-active:text-white data-active:shadow-none"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Satu panel yang isinya berganti, supaya harga beranimasi dari nilai lama ke baru */}
        <TabsContent value={tab} className="mt-0 grid w-full items-center gap-5 lg:grid-cols-3">
          {paket[tab].map((p, i) => (
            <article
              key={i}
              className={`relative flex flex-col overflow-hidden rounded-[28px] p-8 ${
                p.laris
                  ? "bg-kobalt text-white shadow-[0_30px_60px_-30px_rgb(35_100_170/0.8)] lg:py-11"
                  : "border border-garis bg-white text-tinta"
              }`}
            >
              {p.laris && (
                <BorderBeam size={140} duration={9} colorFrom="#bfe3f6" colorTo="#ffffff" borderWidth={1.5} />
              )}

              <div className="flex items-center justify-between gap-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.h3
                    key={p.nama}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="font-display text-xl font-semibold"
                  >
                    {p.nama}
                  </motion.h3>
                </AnimatePresence>
                {p.laris && (
                  <span className="shrink-0 rounded-full bg-kunyit px-3 py-1 text-xs font-bold text-tinta">Terlaris</span>
                )}
              </div>

              <p className="mt-6">
                <AnimatedNumber
                  value={p.hargaAngka}
                  prefix="Rp"
                  format={rupiahRingkas}
                  startOnView={false}
                  className="font-display text-5xl font-bold tracking-tight tabular-nums"
                />
              </p>
              <p className={`mt-2 text-sm ${p.laris ? "text-langit-muda" : "text-tinta-2"}`}>{p.desk}</p>

              <hr className={`my-7 ${p.laris ? "border-white/15" : "border-garis"}`} />

              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={p.nama}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex-1 space-y-3 text-sm"
                >
                  {p.fitur.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${p.laris ? "text-langit-muda" : "text-kobalt"}`}
                        strokeWidth={2.6}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>

              <Button asChild size="lg" variant={p.laris ? "light" : "soft"} className="mt-9 w-full">
                <a
                  href={waLink(`Halo Webkuni, saya tertarik paket ${p.nama}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pilih paket ini
                </a>
              </Button>
            </article>
          ))}
        </TabsContent>
      </Tabs>

      <p className="mt-10 text-center text-sm text-tinta-2">
        Biaya payment gateway dan perpanjangan domain tahun berikutnya dibayar langsung oleh klien.
      </p>
    </section>
  );
}
