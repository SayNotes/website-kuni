"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { paket, waLink, type Paket } from "@/lib/data";
import { AnimatedNumber, rupiahRingkas } from "./AnimatedNumber";
import { Reveal } from "./Reveal";
import { Centang } from "./SebelumSesudah";

export function Harga() {
  return (
    <section id="harga" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Bayar sekali.
          <br className="hidden sm:block" /> Tanpa biaya bulanan.
        </h2>
        <p className="sub-bagian">
          Semua paket sudah responsif, pakai SSL, SEO dasar, dan garansi perbaikan bug 1 bulan. Tidak ada biaya
          tersembunyi.
        </p>
      </Reveal>

      <motion.div
        className="mt-14 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        {paket.map((p) => (
          <KartuPaket key={p.nama} p={p} />
        ))}
      </motion.div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-redup">
        Domain dan hosting sudah termasuk untuk tahun pertama. Mulai tahun kedua, perpanjangannya mulai puluhan ribu hingga
        sekitar Rp800rb per tahun tergantung paket, dibayar langsung oleh klien ke penyedianya.
      </p>
    </section>
  );
}

function KartuPaket({ p }: { p: Paket }) {
  const [tambah, setTambah] = useState(false);
  const harga = tambah && p.tambahan ? p.tambahan.hargaAngka : p.hargaAngka;
  const fitur = tambah && p.tambahan ? [...p.fitur.slice(0, 4), p.tambahan.fitur, ...p.fitur.slice(4)] : p.fitur;
  const pesan = `Halo Webkuni, saya tertarik paket ${p.nama}${tambah && p.tambahan ? ` ${p.tambahan.pesan}` : ""}`;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={`kartu flex h-full flex-col p-6 ${p.laris ? "ring-2 ring-biru" : ""}`}
    >
      <div className="flex h-6 items-center max-lg:h-auto max-lg:empty:hidden">
        {p.laris && (
          <span className="rounded-md bg-biru-muda px-2 py-0.5 font-mono text-xs whitespace-nowrap text-biru">
            Paling laris
          </span>
        )}
      </div>
      <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">{p.nama}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-redup lg:min-h-[96px]">{p.desk}</p>

      <div className="mt-5">
        <AnimatedNumber
          value={harga}
          prefix="Rp"
          format={rupiahRingkas}
          className="block text-[40px] leading-[1.1] font-medium tracking-[-0.04em] tabular-nums"
        />
        <span className="block text-[14px] text-redup">sekali bayar</span>
      </div>

      {/* pilihan tambahan opsional (diatur lewat field `tambahan` di data.ts) */}
      {p.tambahan && (
        <div className="mt-4">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-garis px-3 py-2 text-[13px] transition-colors hover:border-biru has-[:checked]:border-biru has-[:checked]:bg-biru-muda">
            <input
              type="checkbox"
              checked={tambah}
              onChange={(e) => setTambah(e.target.checked)}
              className="size-4 accent-[#2364aa]"
            />
            <span className="flex-1">{p.tambahan.label}</span>
            <span className="font-medium text-biru">+Rp{((p.tambahan.hargaAngka - p.hargaAngka) / 1000).toFixed(0)}rb</span>
          </label>
        </div>
      )}

      <a
        href={waLink(pesan)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 w-full ${p.laris ? "tombol-utama" : "tombol-kedua"}`}
      >
        Pilih {p.nama}
      </a>

      <ul className="mt-7 space-y-2.5 border-t border-garis pt-6 text-[15px]">
        <AnimatePresence initial={false}>
          {fitur.map((f) => (
            <motion.li
              key={f}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex gap-2.5"
            >
              <Centang />
              {f}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </motion.article>
  );
}
