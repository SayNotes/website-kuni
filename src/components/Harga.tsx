"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LABEL_PROMO, paket, setaraBulan, termasuk, waLink, type Paket } from "@/lib/data";
import { AnimatedNumber, rupiahRingkas } from "./AnimatedNumber";
import { Reveal } from "./Reveal";
import { Centang } from "./SebelumSesudah";

/** Ikon Lucide (ISC) untuk daftar "sudah termasuk". */
const jalurIkon: Record<(typeof termasuk)[number]["ikon"], string[]> = {
  domain: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", "M2 12h20"],
  desain: [
    "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
    "M13.5 6.5h.01", "M17.5 10.5h.01", "M6.5 12.5h.01", "M8.5 7.5h.01",
  ],
  server: ["M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z", "M6 6h.01", "M6 18h.01"],
  backup: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5", "M12 7v5l4 2"],
  bug: ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"],
};

function IkonTermasuk({ nama }: { nama: keyof typeof jalurIkon }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {jalurIkon[nama].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Rp129rb, Rp1,25jt — ringkas agar muat satu baris di kartu */
const rupiah = (n: number) =>
  n < 1_000_000
    ? `Rp${Math.round(n / 1000)}rb`
    : `Rp${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "").replace(".", ",")}jt`;

export function Harga() {
  return (
    <section id="harga" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Bayar per tahun.
          <br className="hidden sm:block" /> Semua diurus kami.
        </h2>
        <p className="sub-bagian">
          Tidak perlu mengurus domain, hosting, atau perbaikan sendiri. Bayar tahun pertama, lalu perpanjang dengan harga
          tetap.
        </p>
      </Reveal>

      <motion.div
        className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        {paket.map((p) => (
          <KartuPaket key={p.nama} p={p} />
        ))}
      </motion.div>
      <p className="mt-1 text-center text-[13px] text-redup sm:hidden">Geser untuk melihat paket lain →</p>

      <Reveal>
        <div className="mt-12 rounded-3xl border border-garis bg-permukaan p-6 sm:p-8">
          <h3 className="text-center text-lg font-medium tracking-[-0.02em]">Semua paket sudah termasuk</h3>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-6">
            {termasuk.map((t) => (
              <li key={t.judul} className="flex w-full gap-3.5 sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-biru-muda text-biru">
                  <IkonTermasuk nama={t.ikon} />
                </span>
                <span>
                  <span className="block text-[15px] font-medium">{t.judul}</span>
                  <span className="mt-0.5 block text-[14px] leading-relaxed text-redup">{t.desk}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-redup">
        *Harga dapat berubah tergantung fitur yang Anda butuhkan.
      </p>
    </section>
  );
}

function KartuPaket({ p }: { p: Paket }) {
  const [buka, setBuka] = useState(false);
  const BATAS = 4;
  const fitur = buka ? p.fitur : p.fitur.slice(0, BATAS);
  const sisa = p.fitur.length - BATAS;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={`kartu flex w-[84%] shrink-0 snap-start flex-col p-6 sm:h-full sm:w-auto ${p.laris ? "ring-2 ring-biru" : ""}`}
    >
      <div className="flex h-6 flex-wrap items-center gap-1.5">
        <span className="rounded-md bg-hijau/12 px-2 py-0.5 font-mono text-xs whitespace-nowrap text-hijau">{LABEL_PROMO}</span>
        {p.laris && (
          <span className="rounded-md bg-biru-muda px-2 py-0.5 font-mono text-xs whitespace-nowrap text-biru">Rekomendasi</span>
        )}
      </div>
      <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">{p.nama}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-redup lg:min-h-[96px]">{p.desk}</p>

      <div className="mt-5">
        <span className="flex items-center gap-2 text-[15px]">
          <s className="text-redup decoration-redup/70">{rupiah(p.hargaNormal)}</s>
          <span className="rounded-md bg-hijau/12 px-1.5 py-0.5 text-[12px] font-medium text-hijau">
            Hemat {Math.floor((1 - p.hargaAngka / p.hargaNormal) * 100)}%
          </span>
        </span>
        <AnimatedNumber
          value={p.hargaAngka}
          prefix="Rp"
          format={rupiahRingkas}
          className="block text-[40px] leading-[1.1] font-medium tracking-[-0.04em] tabular-nums"
        />
        <span className="block text-[14px] text-redup">
          tahun pertama · setara <span className="font-medium whitespace-nowrap text-tinta">{setaraBulan(p.hargaAngka)}/bulan</span>
        </span>
        <span className="mt-3 block border-t border-dashed border-garis pt-3 text-[14px] text-redup">
          Perpanjangan <span className="font-medium whitespace-nowrap text-tinta">{rupiah(p.perpanjangan)}/tahun</span>
        </span>
        <span className="block text-[13px] font-medium text-hijau">Harga tetap, tidak naik</span>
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
      {sisa > 0 && (
        <button
          type="button"
          onClick={() => setBuka((b) => !b)}
          aria-expanded={buka}
          className="mt-4 flex items-center gap-1.5 self-start text-[14px] font-medium text-biru hover:text-biru-tua"
        >
          {buka ? "Sembunyikan" : `+${sisa} fitur lainnya`}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`transition-transform ${buka ? "rotate-180" : ""}`}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      )}
    </motion.article>
  );
}
