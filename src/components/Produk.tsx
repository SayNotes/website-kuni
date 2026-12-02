"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { kategori, produk, waLink } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { SectionTitle } from "./SectionTitle";

type Kat = (typeof kategori)[number];
const jumlah = (k: Kat) => (k === "Semua" ? produk.length : produk.filter((p) => p.kategori === k).length);

export function Produk() {
  const [aktif, setAktif] = useState<Kat>("Semua");
  const [drawer, setDrawer] = useState(false);
  const list = aktif === "Semua" ? produk : produk.filter((p) => p.kategori === aktif);

  return (
    <section id="produk" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionTitle eyebrow="Produk" desc="15 jenis website, pilih yang paling dekat dengan usaha Anda.">
        Mau dibuatkan website apa?
      </SectionTitle>

      <Tabs value={aktif} onValueChange={(v) => setAktif(v as Kat)} className="mt-10 items-center gap-8">
        {/* Desktop: segmented control */}
        <TabsList aria-label="Filter kategori" className="hidden h-12 rounded-full bg-white p-1.5 ring-1 ring-garis md:inline-flex">
          {kategori.map((k) => (
            <TabsTrigger
              key={k}
              value={k}
              className="h-full flex-none rounded-full px-4 text-sm font-semibold text-tinta-2 hover:text-tinta data-active:bg-kobalt data-active:text-white data-active:shadow-none"
            >
              {k}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Mobile: filter di bottom drawer */}
        <Drawer open={drawer} onOpenChange={setDrawer}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm ring-1 ring-garis md:hidden"
            >
              <span className="text-tinta-2">Kategori:</span>
              <span className="font-semibold text-tinta">{aktif}</span>
              <ChevronDown className="size-4 text-tinta-2" aria-hidden="true" />
            </button>
          </DrawerTrigger>
          <DrawerContent className="bg-white">
            <DrawerHeader className="text-left">
              <DrawerTitle className="font-display text-lg">Pilih kategori</DrawerTitle>
              <DrawerDescription>Tampilkan jenis website sesuai bidang usaha Anda.</DrawerDescription>
            </DrawerHeader>
            <ul className="px-4 pb-6">
              {kategori.map((k) => (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => {
                      setAktif(k);
                      setDrawer(false);
                    }}
                    className={`flex h-13 w-full items-center justify-between rounded-xl px-3 text-left ${
                      aktif === k ? "bg-kertas-2 font-semibold text-kobalt-tua" : "text-tinta"
                    }`}
                  >
                    <span>
                      {k} <span className="text-sm text-tinta-2">({jumlah(k)})</span>
                    </span>
                    {aktif === k && <Check className="size-5 text-kobalt" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
          </DrawerContent>
        </Drawer>

        <TabsContent value={aktif} className="mt-0 w-full">
          <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p) => (
                <motion.li
                  key={p.nama}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                >
                  <a
                    href={waLink(`Halo Webkuni, saya tertarik dibuatkan ${p.nama}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-3xl border border-garis bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-langit/60 hover:shadow-[0_16px_40px_-24px_rgb(35_100_170/0.5)]"
                  >
                    <span className="text-xs font-semibold text-kobalt">{p.kategori}</span>
                    <span className="mt-2 font-display text-lg font-semibold text-tinta">{p.nama}</span>
                    <span className="mt-1.5 flex-1 text-sm leading-relaxed text-tinta-2">{p.desk}</span>
                    <span className="mt-6 flex items-center justify-between">
                      <span className="text-sm text-tinta-2">
                        mulai <span className="font-display text-base font-bold text-tinta">{p.harga}</span>
                      </span>
                      <span className="grid size-9 place-items-center rounded-full bg-kertas-2 text-kobalt-tua transition-colors group-hover:bg-kobalt group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </TabsContent>
      </Tabs>
    </section>
  );
}
