"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { angkaRupiah, kategori, produk, setaraBulan, waLink } from "@/lib/data";
import { Reveal } from "./Reveal";
import { WaIcon } from "./WaIcon";

export function Produk() {
  const [aktif, setAktif] = useState<(typeof kategori)[number]>("Semua");
  const list = aktif === "Semua" ? produk : produk.filter((p) => p.kategori === aktif);

  return (
    <section id="produk" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Semua jenis website,
          <br className="hidden sm:block" /> satu tempat.
        </h2>
        <p className="sub-bagian">
          Pilih yang paling dekat dengan usaha Anda. Tidak ada yang pas? Kami buatkan sesuai kebutuhan.
        </p>
      </Reveal>

      <Reveal className="mt-12 flex justify-center">
        <div
          className="flex max-w-full gap-1 overflow-x-auto rounded-[14px] bg-permukaan p-1 shadow-kartu"
          role="tablist"
          aria-label="Filter kategori"
        >
          {kategori.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={aktif === k}
              onClick={() => setAktif(k)}
              className="relative shrink-0 rounded-[10px] px-4 py-2 text-[14px] font-medium"
            >
              {aktif === k && (
                <motion.span
                  layoutId="kategori-pill"
                  className="absolute inset-0 rounded-[10px] bg-tinta"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className={`relative transition-colors ${aktif === k ? "text-kanvas" : "text-redup hover:text-tinta"}`}>
                {k}
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.li
              key={p.nama}
              layout
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              transition={{ duration: 0.3 }}
              className="kartu group"
            >
              <a
                href={waLink(`Halo Webkuni, saya tertarik dibuatkan ${p.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col p-5"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[17px] font-medium tracking-[-0.01em]">{p.nama}</span>
                  <span className="label-mono shrink-0 text-redup">{p.kategori}</span>
                </span>
                <span className="mt-1.5 flex-1 text-[14px] leading-relaxed text-redup">{p.desk}</span>
                <span className="mt-5 flex items-center gap-3 border-t border-garis pt-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-biru-muda text-biru transition-transform group-hover:scale-105">
                    <WaIcon className="size-[18px]" />
                    <span className="sr-only">Tanya via WhatsApp</span>
                  </span>
                  <span className="text-[14px]">
                    <span className="block">
                      {p.hargaNormal ? <s className="mr-1.5 text-[13px] text-redup">{p.hargaNormal}</s> : <span className="text-redup">mulai </span>}
                      <span className="text-[17px] font-semibold tracking-[-0.01em] text-biru">{p.harga}</span>
                      <span className="text-redup">{p.sekali ? " sekali bayar" : "/tahun"}</span>
                    </span>
                    {!p.sekali && (
                      <span className="block text-[12px] text-redup">
                        setara {setaraBulan(angkaRupiah(p.harga))}/bln{p.perpanjangan && ` · perpanjangan ${p.perpanjangan}/thn`}
                      </span>
                    )}
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
