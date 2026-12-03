"use client";

import { motion } from "motion/react";
import { paket, waLink } from "@/lib/data";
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
          Semua paket sudah responsif, pakai SSL, dan SEO dasar. Tidak ada biaya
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
          <motion.article
            key={p.nama}
            variants={{
              hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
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
            <p className="mt-2 text-[15px] leading-relaxed text-redup lg:min-h-[72px]">{p.desk}</p>
            <div className="mt-5">
              <AnimatedNumber
                value={p.hargaAngka}
                prefix="Rp"
                format={rupiahRingkas}
                className="block text-[40px] leading-[1.1] font-medium tracking-[-0.04em] tabular-nums"
              />
              <span className="block text-[14px] text-redup">sekali bayar</span>
            </div>
            <a
              href={waLink(`Halo Webkuni, saya tertarik paket ${p.nama}`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 w-full ${p.laris ? "tombol-utama" : "tombol-kedua"}`}
            >
              Pilih {p.nama}
            </a>
            <ul className="mt-7 space-y-2.5 border-t border-garis pt-6 text-[15px]">
              {p.fitur.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Centang />
                  {f}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      <p className="mt-10 text-center text-sm text-redup">
        Domain dan hosting sudah termasuk untuk tahun pertama. Mulai tahun
        kedua, perpanjangannya dibayar langsung oleh klien.
      </p>
    </section>
  );
}
