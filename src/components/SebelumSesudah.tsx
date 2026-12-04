"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { fotoKue, ukuran } from "@/lib/foto";
import { Pemandangan } from "./Pemandangan";
import { Reveal } from "./Reveal";

const sebelum = [
  "Tertulis “Tidak aman” di browser",
  "Berantakan saat dibuka di HP",
  "Tidak muncul saat dicari di Google",
  "Harus minta tolong untuk ganti satu kalimat",
];
const sesudah = [
  "SSL aktif, ada ikon gembok",
  "Rapi di semua ukuran layar",
  "SEO dasar dan Google Maps terpasang",
  "Dashboard untuk mengubah isi sendiri",
];

const kue = [
  { nama: "Berry Layer", harga: "Rp38.000", foto: fotoKue.berry },
  { nama: "Strawberry Shortcake", harga: "Rp42.000", foto: fotoKue.stroberi },
  { nama: "Blueberry Cheesecake", harga: "Rp40.000", foto: fotoKue.cheesecake },
];

export function SebelumSesudah() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Bedanya website asal jadi
          <br className="hidden sm:block" /> dan website yang dirakit.
        </h2>
        <p className="sub-bagian">
          Geser garis di tengah untuk membandingkan. Toko yang sama, kesan yang jauh berbeda.
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <Perbandingan />
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
        <Reveal className="kartu p-6">
          <p className="font-tangan text-2xl text-redup">Sebelum</p>
          <h3 className="mt-1 text-xl font-medium tracking-[-0.02em]">Website asal jadi</h3>
          <ul className="mt-4 space-y-2.5 text-[15px] text-redup">
            {sebelum.map((t) => (
              <li key={t} className="flex gap-2.5">
                <Silang />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="kartu p-6 ring-2 ring-biru/70" delay={0.08}>
          <p className="font-tangan text-2xl text-biru">Sesudah</p>
          <h3 className="mt-1 text-xl font-medium tracking-[-0.02em]">Dirakit oleh Webkuni</h3>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {sesudah.map((t) => (
              <li key={t} className="flex gap-2.5">
                <Centang />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Slider perbandingan: halaman lama di atas, halaman baru di bawah, dipotong oleh garis geser. */
function Perbandingan() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const terlihat = useInView(ref, { once: true, margin: "-120px" });
  const dilayar = useInView(ref);
  const posisi = useMotionValue(reduce ? 50 : 88);
  const [nilai, setNilai] = useState(reduce ? 50 : 88);
  const [disentuh, setDisentuh] = useState(false);
  useMotionValueEvent(posisi, "change", (v) => setNilai(v));

  // petunjuk: garis bergeser sendiri sekali saat pertama terlihat
  useEffect(() => {
    if (!terlihat || reduce || disentuh) return;
    const kontrol = animate(posisi, [88, 14, 50], { duration: 3.2, ease: "easeInOut", delay: 0.4 });
    return () => kontrol.stop();
  }, [terlihat, reduce, disentuh, posisi]);

  const lama = nilai > 50;

  return (
    <div ref={ref} className="relative">
      <div className="pointer-events-none mb-4 flex items-end justify-between px-6 md:px-16" aria-hidden="true">
        <span className={`font-tangan text-3xl transition-colors ${lama ? "text-tinta" : "text-redup/60"}`}>Sebelum</span>
        <span className={`font-tangan text-3xl transition-colors ${lama ? "text-biru/50" : "text-biru"}`}>Sesudah</span>
      </div>

      <div className="terang relative overflow-hidden rounded-[28px] shadow-kartu">
        <Pemandangan varian="siang" />
        <div className="relative px-3 pt-8 sm:px-10 md:px-16 md:pt-12">
          <div className="relative mx-auto max-w-[880px] overflow-hidden rounded-t-[14px] bg-white shadow-jendela">
            {/* bilah alamat ikut berubah sesuai sisi yang dominan */}
            <div className="flex items-center gap-3 border-b border-garis bg-kanvas px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center gap-2 overflow-hidden rounded-lg bg-white px-3 text-xs shadow-kartu">
                {lama ? (
                  <>
                    <span className="rounded bg-[#fde8e8] px-1.5 py-0.5 text-[11px] font-medium text-[#c0392b]">Tidak aman</span>
                    <span className="truncate text-redup">tokokue-mama.blogspot.com</span>
                  </>
                ) : (
                  <>
                    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" fill="#12a57b" />
                    </svg>
                    <span className="text-redup">tokokuemama.com</span>
                  </>
                )}
              </div>
              <span className="w-[42px]" />
            </div>

            <div className="relative aspect-[4/5] select-none sm:aspect-[16/10]">
              <HalamanBaru />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - nilai}% 0 0)` }}>
                <HalamanLama hidup={dilayar && !reduce} />
              </div>

              {/* garis & pegangan */}
              <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${nilai}%` }} aria-hidden="true">
                <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgb(16_24_40/0.15),0_0_16px_rgb(16_24_40/0.25)]" />
                <motion.div
                  className="absolute top-1/2 left-0 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-tinta shadow-jendela"
                  animate={disentuh || reduce || !dilayar ? { scale: 1 } : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.6, repeat: disentuh ? 0 : Infinity }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                  </svg>
                </motion.div>
              </div>

              {/* input range transparan: bisa digeser dengan mouse, jari, dan keyboard */}
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(nilai)}
                onChange={(e) => {
                  setDisentuh(true);
                  posisi.stop();
                  posisi.set(Number(e.target.value));
                }}
                onPointerDown={() => {
                  setDisentuh(true);
                  posisi.stop();
                }}
                aria-label="Geser untuk membandingkan website sebelum dan sesudah"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Website lama: font bawaan, warna mencolok, tata letak berantakan. */
function HalamanLama({ hidup }: { hidup: boolean }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden p-3 sm:p-5"
      style={{
        fontFamily: "'Times New Roman', Times, serif",
        backgroundColor: "#fffdf2",
        backgroundImage: "radial-gradient(#e6e1c8 1px, transparent 1px)",
        backgroundSize: "10px 10px",
      }}
    >
      <div className="overflow-hidden border-2 border-[#d4b800] bg-[#fff36b] py-1 text-[10px] font-bold text-[#a00000] sm:text-[12px]">
        <motion.div
          className="whitespace-nowrap"
          animate={hidup ? { x: ["100%", "-100%"] } : { x: "0%" }}
          transition={hidup ? { duration: 9, repeat: Infinity, ease: "linear" } : { duration: 0 }}
        >
          *** SELAMAT DATANG DI WEBSITE KAMI!!! *** PROMO KUE ENAK MURAH *** HUB SMS ***
        </motion.div>
      </div>
      <p className="mt-3 text-[22px] text-[#1a0dab] underline sm:text-[30px]" style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive" }}>
        Toko Kue Mama
      </p>
      <p className="text-[11px] text-[#555] sm:text-[13px]">
        <span className="text-[#1a0dab] underline">Home</span> | <span className="text-[#1a0dab] underline">Produk</span> |{" "}
        <span className="text-[#1a0dab] underline">Buku Tamu</span> | <span className="text-[#1a0dab] underline">Link</span>
      </p>
      <div className="mt-3 flex gap-3">
        <div className="relative h-[110px] w-[42%] shrink-0 rotate-1 overflow-hidden border-4 border-double border-[#999] sm:h-[180px]">
          {/* foto beresolusi rendah agar terlihat pecah */}
          <Image
            src={ukuran(fotoKue.utama, 48, 40)}
            alt=""
            fill
            unoptimized
            sizes="200px"
            className="object-cover"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
        <div className="space-y-1.5 text-[11px] leading-tight text-[#333] sm:text-[13px]">
          <p>
            Kami menjual kue ulang tahun, kue tart, kue kering dll. Harga murah meriah!!! Bisa pesan dulu. Untuk harga
            silahkan tanya.
          </p>
          <p className="font-bold text-[#c00]">PESAN SEKARANG JUGA!!!</p>
          <p className="text-[10px] text-[#888]">Terakhir diperbarui: 12/03/2019</p>
        </div>
      </div>
      <table className="mt-3 w-full border-collapse text-[10px] sm:text-[12px]">
        <tbody>
          {["Kue Tart", "Kue Coklat", "Kue Keju"].map((k) => (
            <tr key={k}>
              <td className="border border-[#999] px-2 py-0.5">{k}</td>
              <td className="border border-[#999] px-2 py-0.5 text-[#888]">harga tanya</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-[10px] text-[#555] sm:right-5 sm:bottom-5 sm:left-5 sm:text-[11px]">
        <span>Hubungi: 0812xxxx (sms saja)</span>
        <span className="border border-[#333] bg-black px-1.5 py-0.5 font-mono text-[#33ff33]">Pengunjung: 000127</span>
      </div>
    </div>
  );
}

/** Website baru: foto asli, tipografi rapi, tombol pesan jelas. */
function HalamanBaru() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fff8f4] p-3 text-[#4a2b22] sm:p-6">
      <nav className="flex items-center justify-between">
        <span className="text-[14px] font-bold tracking-tight sm:text-[16px]">Kue Mama</span>
        <span className="hidden gap-5 text-[12px] text-[#8a6a5f] sm:flex">
          <span>Menu</span>
          <span>Pesan</span>
          <span>Lokasi</span>
        </span>
        <span className="rounded-full bg-[#4a2b22] px-3 py-1.5 text-[10px] font-semibold text-white sm:text-[11px]">Pesan via WhatsApp</span>
      </nav>

      <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-[1.05fr_1fr] sm:items-center sm:gap-6">
        <div>
          <p className="text-[10px] font-semibold text-[#c2410c] sm:text-[11px]">Dibuat pagi ini</p>
          <h3 className="mt-1 text-[clamp(1.2rem,2.8vw,2.1rem)] leading-[1.05] font-bold tracking-[-0.025em]">
            Kue ulang tahun, diantar hari ini.
          </h3>
          <p className="mt-2 text-[11px] text-[#8a6a5f] sm:text-[13px]">Pesan sampai jam 12, sampai sore di Solo.</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="rounded-lg bg-[#4a2b22] px-3 py-2 text-[11px] font-semibold text-white sm:text-[12px]">Lihat menu</span>
            <span className="text-[11px] text-[#8a6a5f]">★ 4,9 (860 ulasan)</span>
          </div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_20px_40px_-20px_rgb(74_43_34/0.5)] sm:aspect-[4/3]">
          <Image src={ukuran(fotoKue.utama, 640, 480)} alt={fotoKue.utama.alt} fill unoptimized sizes="(min-width: 640px) 400px, 90vw" className="object-cover" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-6 sm:gap-4">
        {kue.map((k) => (
          <div key={k.nama} className="rounded-xl bg-white p-1.5 shadow-[0_1px_2px_rgb(74_43_34/0.1)] sm:p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src={ukuran(k.foto, 320, 240)} alt={k.foto.alt} fill unoptimized sizes="(min-width: 640px) 240px, 30vw" className="object-cover" />
            </div>
            <p className="mt-1.5 truncate text-[10px] font-semibold sm:text-[12px]">{k.nama}</p>
            <p className="text-[10px] text-[#8a6a5f] sm:text-[11px]">{k.harga}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Centang({ className = "" }: { className?: string }) {
  return (
    <svg className={`mt-1 shrink-0 ${className}`} width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 10.5l3 3L15 6.5" stroke="#2364aa" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Silang() {
  return (
    <svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 6l8 8M14 6l-8 8" stroke="#9aa3ae" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
