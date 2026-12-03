"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { TombolJeda } from "./TombolJeda";

type Mini = {
  jenis: string;
  desk: string;
  bg: string;
  ink: string;
  accent: string;
  layout: "toko" | "profil" | "undangan" | "landing" | "menu" | "kursus";
};

const contoh: Mini[] = [
  { jenis: "Toko online", desk: "Katalog, keranjang, pembayaran", bg: "#fbf3e8", ink: "#6b3e26", accent: "#e8a33d", layout: "toko" },
  { jenis: "Company profile", desk: "Profil usaha yang meyakinkan", bg: "#eef5f6", ink: "#0f4c5c", accent: "#f2994a", layout: "profil" },
  { jenis: "Undangan digital", desk: "RSVP dan peta lokasi", bg: "#fbf1f1", ink: "#8a4a5c", accent: "#9bb59a", layout: "undangan" },
  { jenis: "Landing page", desk: "Satu halaman, satu tujuan", bg: "#1b2430", ink: "#f8f9fb", accent: "#7fb0e0", layout: "landing" },
  { jenis: "Menu digital", desk: "Pesan langsung dari meja", bg: "#f2f7ec", ink: "#2f5d2a", accent: "#e4572e", layout: "menu" },
  { jenis: "Portofolio kreator", desk: "Video karya dan profil singkat", bg: "#eef3f9", ink: "#2c6aa8", accent: "#1f9d6b", layout: "kursus" },
];

export function Contoh() {
  const row = [...contoh, ...contoh];
  const [jeda, setJeda] = useState(false);
  return (
    <section id="contoh" className="overflow-hidden py-24 md:py-36">
      <Reveal className="px-4">
        <h2 className="judul-bagian">
          Contoh tampilan
          <br className="hidden sm:block" /> yang bisa kami buat.
        </h2>
        <p className="sub-bagian">
          Ilustrasi contoh desain. Warna, huruf, dan gaya disesuaikan dengan brand Anda.
        </p>
      </Reveal>

      <div className="group mt-16 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul
          className="flex w-max animate-geser gap-4 group-hover:[animation-play-state:paused]"
          style={jeda ? { animationPlayState: "paused" } : undefined}
        >
          {row.map((c, i) => (
            <li key={i} className="kartu w-[250px] shrink-0 p-2 sm:w-[280px]" aria-hidden={i >= contoh.length}>
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-[14px] p-4"
                style={{ background: c.bg }}
              >
                <MiniLayout c={c} />
              </div>
              <div className="p-3 pt-4">
                <p className="font-medium">{c.jenis}</p>
                <p className="text-[14px] text-redup">{c.desk}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl justify-center px-4">
        <TombolJeda jeda={jeda} onToggle={() => setJeda((j) => !j)} label="deretan contoh" />
      </div>
    </section>
  );
}

function Bar({ w, c, h = 6, o = 1 }: { w: string; c: string; h?: number; o?: number }) {
  return <span className="block rounded-full" style={{ width: w, height: h, background: c, opacity: o }} />;
}

function MiniLayout({ c }: { c: Mini }) {
  const top = (
    <div className="mb-4 flex items-center justify-between">
      <Bar w="34%" c={c.ink} h={8} />
      <span className="flex gap-1.5">
        <Bar w="18px" c={c.ink} o={0.3} />
        <Bar w="18px" c={c.ink} o={0.3} />
        <Bar w="18px" c={c.ink} o={0.3} />
      </span>
    </div>
  );

  switch (c.layout) {
    case "toko":
      return (
        <>
          {top}
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="rounded-xl bg-white/70 p-2">
                <div className="mb-2 aspect-square rounded-lg" style={{ background: k % 3 === 0 ? c.accent : c.ink, opacity: k % 3 === 0 ? 1 : 0.18 }} />
                <Bar w="70%" c={c.ink} h={5} />
                <div className="mt-1.5"><Bar w="40%" c={c.accent} h={5} /></div>
              </div>
            ))}
          </div>
          <div className="absolute right-4 bottom-4 left-4 rounded-xl py-2.5 text-center text-xs font-bold text-white" style={{ background: c.ink }}>
            Pesan via WhatsApp (3)
          </div>
        </>
      );
    case "profil":
      return (
        <>
          {top}
          <div className="mb-4 aspect-[16/9] rounded-xl" style={{ background: c.ink }}>
            <div className="space-y-1.5 p-3 pt-6">
              <Bar w="70%" c="#fff" h={8} />
              <Bar w="45%" c="#fff" h={5} o={0.6} />
              <div className="pt-1"><Bar w="30%" c={c.accent} h={10} /></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((k) => (
              <div key={k} className="space-y-1.5 rounded-lg bg-white p-2">
                <span className="block size-5 rounded-md" style={{ background: c.accent, opacity: 0.8 }} />
                <Bar w="80%" c={c.ink} h={4} />
                <Bar w="60%" c={c.ink} h={4} o={0.4} />
              </div>
            ))}
          </div>
        </>
      );
    case "undangan":
      return (
        <div className="flex h-full flex-col items-center justify-center text-center" style={{ color: c.ink, fontFamily: "Georgia, serif" }}>
          <span className="mb-3 block h-px w-16" style={{ background: c.accent }} />
          <p className="text-xs italic opacity-70">The wedding of</p>
          <p className="my-2 text-3xl">Rani &amp; Dimas</p>
          <p className="text-xs">12 Desember 2026</p>
          <span className="mt-3 block h-px w-16" style={{ background: c.accent }} />
          <span className="mt-6 rounded-full px-4 py-2 text-[11px] font-bold text-white" style={{ background: c.ink }}>
            Konfirmasi hadir
          </span>
        </div>
      );
    case "landing":
      return (
        <>
          {top}
          <div className="mt-6 space-y-2">
            <Bar w="90%" c={c.ink} h={14} />
            <Bar w="65%" c={c.ink} h={14} />
            <div className="pt-2"><Bar w="80%" c={c.ink} h={5} o={0.5} /></div>
            <Bar w="55%" c={c.ink} h={5} o={0.5} />
          </div>
          <div className="mt-5 inline-block rounded-lg px-4 py-2 text-xs font-bold" style={{ background: c.accent, color: c.bg }}>
            Daftar sekarang
          </div>
          <div className="absolute -right-6 -bottom-6 size-36 rounded-full" style={{ background: c.accent, opacity: 0.25 }} />
        </>
      );
    case "menu":
      return (
        <>
          {top}
          {["Nasi goreng", "Mie ayam", "Es teh", "Pisang bakar"].map((m, k) => (
            <div key={m} className="mb-2 flex items-center gap-2 rounded-xl bg-white p-2">
              <span className="size-9 shrink-0 rounded-lg" style={{ background: k === 0 ? c.accent : c.ink, opacity: k === 0 ? 1 : 0.2 }} />
              <span className="flex-1 text-[11px] font-semibold" style={{ color: c.ink }}>{m}</span>
              <span className="grid size-5 place-items-center rounded-full text-xs font-bold text-white" style={{ background: c.accent }}>+</span>
            </div>
          ))}
          <p className="absolute bottom-4 left-4 text-[10px] font-semibold" style={{ color: c.ink }}>Meja 07</p>
        </>
      );
    case "kursus":
      return (
        <>
          {top}
          <div className="relative mb-3 grid aspect-video place-items-center rounded-xl" style={{ background: c.ink }}>
            <span className="grid size-10 place-items-center rounded-full bg-white">
              <svg width="14" height="14" viewBox="0 0 10 10"><path d="M3 2l5 3-5 3z" fill={c.ink} /></svg>
            </span>
            <span className="absolute right-3 bottom-2 left-3 h-1 rounded-full bg-white/30">
              <span className="block h-full w-2/5 rounded-full" style={{ background: c.accent }} />
            </span>
          </div>
          {[1, 2, 3].map((k) => (
            <div key={k} className="mb-1.5 flex items-center gap-2">
              <span className="size-4 rounded-full" style={{ background: k === 1 ? c.accent : c.ink, opacity: k === 1 ? 1 : 0.2 }} />
              <Bar w={`${70 - k * 10}%`} c={c.ink} h={5} o={0.6} />
            </div>
          ))}
        </>
      );
  }
}
