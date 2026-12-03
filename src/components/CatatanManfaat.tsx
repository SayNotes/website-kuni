"use client";

import { motion, useReducedMotion } from "motion/react";

type Warna = "lime" | "magenta" | "jingga" | "biru";

const lipatan: Record<Warna, { muka: string; belakang: string; klip: string }> = {
  lime: { muka: "#d4f53c", belakang: "#a9cc12", klip: "#7aa80a" },
  magenta: { muka: "#ee86f5", belakang: "#c94bd4", klip: "#b23cc0" },
  jingga: { muka: "#ff9a3d", belakang: "#e8650f", klip: "#e8650f" },
  biru: { muka: "#4aa8ff", belakang: "#1677e0", klip: "#2bb57e" },
};

export const manfaat: {
  besar: string;
  judul: string;
  isi: string;
  warna: Warna;
  sudut: "atas" | "bawah";
  klip?: "kiri" | "tengah" | "kanan";
}[] = [
  {
    besar: "Google",
    judul: "Pelanggan baru dari pencarian",
    isi: "Orang yang sedang mencari produk atau jasa seperti milik Anda bisa menemukan usaha Anda, lalu langsung chat.",
    warna: "lime",
    sudut: "atas",
  },
  {
    besar: "Lebih yakin",
    judul: "Calon pembeli cepat closing",
    isi: "Pembeli lebih berani transfer ke usaha yang punya website resmi dengan harga, alamat, dan kontak yang jelas.",
    warna: "magenta",
    sudut: "bawah",
    klip: "kiri",
  },
  {
    besar: "24/7",
    judul: "Jualan tanpa jam tutup",
    isi: "Katalog dan tombol pesan terus bekerja di luar jam buka, termasuk akhir pekan dan hari libur.",
    warna: "jingga",
    sudut: "atas",
    klip: "tengah",
  },
  {
    besar: "0%",
    judul: "Komisi marketplace",
    isi: "Pesanan masuk langsung ke Anda, tanpa potongan komisi marketplace di setiap transaksi.",
    warna: "biru",
    sudut: "bawah",
  },
  {
    besar: "1 link",
    judul: "Hemat waktu balas chat",
    isi: "Menu, harga, dan cara pesan cukup dikirim lewat satu link, tidak perlu mengetik ulang setiap hari.",
    warna: "lime",
    sudut: "atas",
    klip: "kanan",
  },
];

/** Posisi catatan di sekitar mockup pada layar lebar (xl ke atas). */
const posisi = [
  { kelas: "-left-16 top-[3%]", miring: -5, coretan: "kiri" },
  { kelas: "-right-12 top-[5%]", miring: 4, coretan: null },
  { kelas: "-right-16 top-[40%]", miring: -3, coretan: "kanan" },
  { kelas: "-left-12 top-[62%]", miring: 3, coretan: null },
  { kelas: "-right-10 top-[73%]", miring: 4, coretan: null },
] as const;

const LIPAT = 30; // ukuran sudut terlipat (px)

function PenjepitKertas({ warna, className }: { warna: string; className: string }) {
  return (
    <svg viewBox="0 0 24 60" className={className} fill="none" aria-hidden="true">
      <path
        d="M8 22V10a4 4 0 0 1 8 0v34a7 7 0 0 1-14 0V16"
        stroke={warna}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 22V10a4 4 0 0 1 8 0" stroke="#fff" strokeOpacity=".45" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function Coretan({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 90 20" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 12c6-6 9 6 15 0s9 6 15 0 9 6 15 0 8 5 13 0M66 10l10-2M70 15l14-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="0.1 0"
      />
    </svg>
  );
}

function Catatan({
  m,
  miring,
  delay,
  coretan,
}: {
  m: (typeof manfaat)[number];
  miring: number;
  delay: number;
  coretan?: "kiri" | "kanan" | null;
}) {
  const reduce = useReducedMotion();
  const w = lipatan[m.warna];
  const potong =
    m.sudut === "atas"
      ? `polygon(0 0, calc(100% - ${LIPAT}px) 0, 100% ${LIPAT}px, 100% 100%, 0 100%)`
      : `polygon(0 0, 100% 0, 100% calc(100% - ${LIPAT}px), calc(100% - ${LIPAT}px) 100%, 0 100%)`;

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 24, rotate: miring * 2, scale: 0.94, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, rotate: miring, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 140, damping: 17, delay }}
      whileHover={reduce ? undefined : { rotate: 0, y: -6, scale: 1.03 }}
      className="relative w-full max-w-[250px]"
      style={{ filter: "drop-shadow(0 18px 24px rgb(16 24 40 / 0.18)) drop-shadow(0 1px 1px rgb(16 24 40 / 0.12))" }}
    >
      {/* kertas */}
      <div className="rounded-[10px] bg-white px-5 pt-5 pb-6" style={{ clipPath: potong }}>
        <p className="text-[32px] leading-none font-semibold tracking-[-0.04em] text-tinta">{m.besar}</p>
        <figcaption className="mt-4 text-[15px] leading-snug font-semibold tracking-[-0.01em] text-tinta">
          {m.judul}
        </figcaption>
        <p className="mt-1.5 text-[13px] leading-relaxed text-redup">{m.isi}</p>
      </div>

      {/* sudut terlipat: bayangan di pembungkus agar tidak ikut terpotong */}
      <span
        aria-hidden="true"
        className="absolute"
        style={{
          width: LIPAT,
          height: LIPAT,
          right: 0,
          ...(m.sudut === "atas" ? { top: 0 } : { bottom: 0 }),
          filter: "drop-shadow(-2px 2px 2px rgb(16 24 40 / 0.22))",
        }}
      >
        <span
          className="block size-full"
          style={{
            background: `linear-gradient(${m.sudut === "atas" ? "45deg" : "135deg"}, ${w.muka} 0%, ${w.muka} 45%, ${w.belakang} 100%)`,
            clipPath: m.sudut === "atas" ? "polygon(0 0, 0 100%, 100% 100%)" : "polygon(0 0, 100% 0, 0 100%)",
            borderRadius: m.sudut === "atas" ? "0 0 0 5px" : "5px 0 0 0",
          }}
        />
      </span>

      {/* penjepit kertas */}
      {m.klip && (
        <PenjepitKertas
          warna={w.klip}
          className={`absolute -top-7 h-14 w-6 ${
            m.klip === "kiri" ? "left-8 -rotate-12" : m.klip === "tengah" ? "left-1/2 rotate-[8deg]" : "right-12 rotate-12"
          }`}
        />
      )}

      {/* coretan tangan */}
      {coretan && (
        <Coretan
          className={`absolute top-[45%] h-5 w-16 text-redup/50 ${coretan === "kanan" ? "-right-14" : "-left-14 -scale-x-100"}`}
        />
      )}
    </motion.figure>
  );
}

/** Catatan di kiri-kanan mockup, hanya di layar lebar. */
export function CatatanSekitar() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
      {manfaat.map((m, i) => (
        <div key={m.judul} className={`pointer-events-auto absolute w-[250px] ${posisi[i].kelas}`}>
          <Catatan m={m} miring={posisi[i].miring} delay={0.15 + i * 0.12} coretan={posisi[i].coretan} />
        </div>
      ))}
    </div>
  );
}

/** Di HP: deretan yang bisa digeser. Di tablet: grid dua kolom. */
export function CatatanGrid() {
  return (
    <div className="mt-8 xl:hidden">
      <div className="mx-auto flex max-w-3xl snap-x snap-mandatory gap-5 overflow-x-auto px-6 pt-9 pb-8 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:justify-items-center sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-4">
        {manfaat.map((m, i) => (
          <div key={m.judul} className="w-[250px] shrink-0 snap-center sm:w-auto">
            <Catatan m={m} miring={i % 2 === 0 ? -2 : 2} delay={i * 0.08} />
          </div>
        ))}
      </div>
      <p className="text-center text-[13px] text-redup sm:hidden">Geser untuk melihat manfaat lainnya</p>
    </div>
  );
}
