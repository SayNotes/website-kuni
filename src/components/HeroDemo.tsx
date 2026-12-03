"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { fotoKopi, ukuran } from "@/lib/foto";
import { Pemandangan } from "./Pemandangan";
import { TombolJeda } from "./TombolJeda";

/* ------------------------------------------------------------------ */
/* Alur cerita: pengunjung datang → pilih produk → bayar → pesanan masuk */
/* ------------------------------------------------------------------ */

type Langkah =
  | "muat"
  | "arah1"
  | "klik1"
  | "arah2"
  | "klik2"
  | "keKeranjang"
  | "bukaKeranjang"
  | "arahPesan"
  | "chatWa"
  | "terkirim"
  | "notif";

const urutan: { id: Langkah; ms: number }[] = [
  { id: "muat", ms: 1400 },
  { id: "arah1", ms: 1000 },
  { id: "klik1", ms: 650 },
  { id: "arah2", ms: 900 },
  { id: "klik2", ms: 650 },
  { id: "keKeranjang", ms: 900 },
  { id: "bukaKeranjang", ms: 1200 },
  { id: "arahPesan", ms: 800 },
  { id: "chatWa", ms: 1900 },
  { id: "terkirim", ms: 1300 },
  { id: "notif", ms: 3200 },
];

const babak = [
  { label: "Pengunjung datang", dari: 0 },
  { label: "Pilih produk", dari: 1 },
  { label: "Pesan via WA", dari: 5 },
  { label: "Pesanan masuk", dari: 10 },
];

const produk = [
  { nama: "Gayo", rasa: "Cokelat, rempah", harga: 85000, foto: fotoKopi.gayo },
  { nama: "Toraja", rasa: "Karamel, buah", harga: 92000, foto: fotoKopi.toraja },
  { nama: "Kintamani", rasa: "Jeruk, segar", harga: 88000, foto: fotoKopi.kintamani },
];

const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroDemo() {
  const reduce = useReducedMotion();
  const bingkai = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const refB1 = useRef<HTMLButtonElement>(null);
  const refB2 = useRef<HTMLButtonElement>(null);
  const refCart = useRef<HTMLButtonElement>(null);
  const refPesan = useRef<HTMLButtonElement>(null);

  const terlihat = useInView(bingkai, { margin: "-120px" });
  const [i, setI] = useState(0);
  const [jeda, setJeda] = useState(false);
  const [kursor, setKursor] = useState({ x: 0, y: 0, tampil: false });

  const langkah: Langkah = reduce ? "notif" : urutan[i].id;
  const idx = urutan.findIndex((u) => u.id === langkah);
  const sampai = (id: Langkah) => idx >= urutan.findIndex((u) => u.id === id);

  const isiKeranjang = sampai("klik2") ? 2 : sampai("klik1") ? 1 : 0;
  const keranjangBuka = sampai("bukaKeranjang") && !sampai("notif");
  const chatBuka = langkah === "chatWa" || langkah === "terkirim";
  const babakAktif = [...babak].reverse().find((b) => idx >= b.dari)?.label;

  // jalankan alur
  useEffect(() => {
    if (reduce || !terlihat || jeda) return;
    const t = setTimeout(() => setI((n) => (n + 1) % urutan.length), urutan[i].ms);
    return () => clearTimeout(t);
  }, [i, terlihat, jeda, reduce]);

  // gerakkan kursor ke elemen yang dituju
  const ukur = useCallback((el: HTMLElement | null) => {
    if (!el || !area.current) return;
    const a = area.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setKursor({ x: r.left - a.left + r.width * 0.62, y: r.top - a.top + r.height * 0.6, tampil: true });
  }, []);

  useLayoutEffect(() => {
    if (reduce) return;
    if (langkah === "muat") {
      const a = area.current?.getBoundingClientRect();
      if (a) setKursor({ x: a.width * 0.85, y: a.height * 1.05, tampil: false });
    }
    if (langkah === "arah1" || langkah === "klik1") ukur(refB1.current);
    if (langkah === "arah2" || langkah === "klik2") ukur(refB2.current);
    if (langkah === "keKeranjang") ukur(refCart.current);
    if (langkah === "arahPesan" || langkah === "chatWa") ukur(refPesan.current);
    if (langkah === "terkirim" || langkah === "notif") setKursor((k) => ({ ...k, tampil: false }));
  }, [langkah, ukur, reduce]);

  // kemiringan 3D yang meluruskan diri saat di-scroll
  const { scrollYProgress } = useScroll({ target: bingkai, offset: ["start end", "start 25%"] });
  const halus = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const rotateX = useTransform(halus, [0, 1], [16, 0]);
  const scale = useTransform(halus, [0, 1], [0.93, 1]);

  const mengklik = langkah === "klik1" || langkah === "klik2" || langkah === "chatWa";

  return (
    <div ref={bingkai} className="[perspective:1800px]">
      <motion.div
        style={reduce ? undefined : { rotateX, scale, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[28px] shadow-kartu"
      >
        <Pemandangan varian="pagi" />

        <div className="relative px-3 pt-8 sm:px-10 md:px-16 md:pt-14">
          {/* babak cerita */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-1">
            {babak.map((b, n) => (
              <div key={b.label} className="flex items-center gap-1" aria-hidden="true">
                <span className="relative rounded-full px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs">
                  {babakAktif === b.label && (
                    <motion.span
                      layoutId="babak-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-kartu"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative transition-colors ${babakAktif === b.label ? "text-tinta" : "text-white/85"}`}>
                    {b.label}
                  </span>
                </span>
                {n < babak.length - 1 && <span className="hidden h-px w-4 bg-white/50 sm:block" />}
              </div>
            ))}
            {!reduce && (
              <TombolJeda jeda={jeda} onToggle={() => setJeda((j) => !j)} label="animasi toko online" className="ml-2" />
            )}
          </div>

          {/* jendela browser */}
          <div
            className="relative mx-auto max-w-[840px] overflow-hidden rounded-t-[14px] bg-white shadow-jendela"
            role="img"
            aria-label="Contoh toko online Kopi Senja: pengunjung memilih kopi, memesan lewat WhatsApp, lalu pesanan masuk ke HP pemilik."
          >
            <div className="flex items-center gap-3 border-b border-garis bg-kanvas px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs text-redup shadow-kartu">
                <Gembok />
                tokokopisenja.com
              </div>
              <span className="w-[42px]" />
            </div>

            {/* isi halaman toko */}
            <div ref={area} className="relative bg-[#fbf6ef] text-[#3b2a20]" style={{ fontFamily: "inherit" }}>
              <div className="px-4 pt-4 pb-6 sm:px-7 sm:pt-5 sm:pb-8">
                <nav className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[13px] font-bold tracking-tight sm:text-[15px]">
                    <Biji /> Kopi Senja
                  </span>
                  <span className="hidden gap-5 text-[12px] text-[#7a6150] sm:flex">
                    <span>Menu</span>
                    <span>Tentang</span>
                    <span>Kontak</span>
                  </span>
                  <button
                    ref={refCart}
                    type="button"
                    tabIndex={-1}
                    className="relative grid size-8 place-items-center rounded-full bg-white shadow-kartu"
                  >
                    <Keranjang />
                    <AnimatePresence>
                      {isiKeranjang > 0 && (
                        <motion.span
                          key={isiKeranjang}
                          initial={{ scale: 0.3 }}
                          animate={{ scale: [1.5, 1] }}
                          exit={{ scale: 0 }}
                          transition={{ duration: 0.35 }}
                          className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-[#c2410c] text-[9px] font-bold text-white"
                        >
                          {isiKeranjang}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </nav>

                <div className="mt-4 grid grid-cols-[1.2fr_1fr] items-center gap-4 sm:mt-5 sm:gap-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-wide text-[#c2410c] sm:text-[11px]">Sangrai minggu ini</p>
                    <h3 className="mt-1 text-[clamp(1rem,2.5vw,1.9rem)] leading-[1.08] font-bold tracking-[-0.02em]">
                      Kopi sangrai segar, diantar hari ini.
                    </h3>
                    <p className="mt-2 hidden text-[12px] text-[#7a6150] sm:block">
                      Biji pilihan dari petani Nusantara, digiling sesuai alat seduh Anda.
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] text-[#7a6150]">
                      <Bintang /> 4,9 dari 1.240 ulasan
                    </span>
                  </div>
                  <Cangkir />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-5 sm:gap-4">
                  {produk.map((p, n) => {
                    const ref = n === 0 ? refB1 : n === 1 ? refB2 : undefined;
                    const ditambah = (n === 0 && sampai("klik1")) || (n === 1 && sampai("klik2"));
                    const hover = (n === 0 && (langkah === "arah1" || langkah === "klik1")) || (n === 1 && (langkah === "arah2" || langkah === "klik2"));
                    return (
                      <motion.div
                        key={p.nama}
                        animate={{ y: hover ? -4 : 0, boxShadow: hover ? "0 14px 28px -14px rgb(59 42 32 / 0.45)" : "0 1px 2px rgb(59 42 32 / 0.08)" }}
                        className="rounded-xl bg-white p-2 sm:p-2.5"
                      >
                        <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-[#efdcc3]">
                          <Image
                            src={ukuran(p.foto, 360, 288)}
                            alt={p.foto.alt}
                            fill
                            unoptimized
                            sizes="(min-width: 768px) 260px, 30vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="mt-2 text-[11px] font-bold sm:text-[13px]">{p.nama}</p>
                        <p className="hidden text-[10px] text-[#7a6150] sm:block">{p.rasa}</p>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span className="text-[10px] font-semibold sm:text-[12px]">{rp(p.harga)}</span>
                          <button
                            ref={ref}
                            type="button"
                            tabIndex={-1}
                            className={`relative min-w-6 rounded-md px-1.5 py-1 text-[10px] font-semibold transition-colors sm:px-2 ${
                              ditambah ? "bg-[#1f9d6b] text-white" : "bg-[#3b2a20] text-white"
                            }`}
                          >
                            <span className="sm:hidden">{ditambah ? "✓" : "+"}</span>
                            <span className="hidden sm:inline">{ditambah ? "✓ Masuk" : "+ Keranjang"}</span>
                            <AnimatePresence>
                              {((n === 0 && langkah === "klik1") || (n === 1 && langkah === "klik2")) && (
                                <motion.span
                                  initial={{ opacity: 0, y: 0 }}
                                  animate={{ opacity: [0, 1, 0], y: -22 }}
                                  transition={{ duration: 0.6 }}
                                  className="absolute -top-1 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[#c2410c]"
                                >
                                  +1
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* kerangka saat halaman dimuat */}
              <AnimatePresence>
                {langkah === "muat" && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 overflow-hidden bg-[#fbf6ef] p-4 sm:p-7"
                  >
                    <div className="flex justify-between">
                      <Tulang className="h-4 w-24" />
                      <Tulang className="size-8 rounded-full" />
                    </div>
                    <div className="mt-6 grid grid-cols-[1.15fr_1fr] gap-6">
                      <div className="space-y-2.5 pt-4">
                        <Tulang className="h-3 w-20" />
                        <Tulang className="h-6 w-full" />
                        <Tulang className="h-6 w-3/4" />
                        <Tulang className="h-3 w-1/2" />
                      </div>
                      <Tulang className="aspect-[16/11] w-full rounded-2xl" />
                    </div>
                    <div className="mt-7 grid grid-cols-3 gap-4">
                      {[0, 1, 2].map((k) => (
                        <Tulang key={k} className="aspect-[5/5] w-full rounded-xl" />
                      ))}
                    </div>
                    <motion.div
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "350%" }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* laci keranjang */}
              <AnimatePresence>
                {keranjangBuka && (
                  <motion.div
                    key="redup"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#3b2a20]/25"
                  />
                )}
              </AnimatePresence>
              <motion.aside
                initial={false}
                animate={{ x: keranjangBuka ? "0%" : "105%" }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="absolute inset-y-0 right-0 flex w-[62%] flex-col bg-white p-3.5 shadow-jendela sm:w-[46%] sm:p-5"
              >
                <p className="text-[13px] font-bold sm:text-[15px]">Keranjang ({isiKeranjang})</p>
                <div className="mt-3 space-y-2.5">
                  {produk.slice(0, 2).map((p) => (
                    <div key={p.nama} className="flex items-center gap-2.5">
                      <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-[#efdcc3]">
                        <Image src={ukuran(p.foto, 80, 80)} alt="" fill unoptimized sizes="40px" className="object-cover" />
                      </span>
                      <span className="flex-1 text-[11px] font-semibold sm:text-[12px]">{p.nama} 200g</span>
                      <span className="text-[11px] sm:text-[12px]">{rp(p.harga)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto border-t border-dashed border-[#e7d8c6] pt-3">
                  <div className="flex justify-between text-[12px] font-bold sm:text-[13px]">
                    <span>Total</span>
                    <span>{rp(produk[0].harga + produk[1].harga)}</span>
                  </div>
                  <motion.button
                    ref={refPesan}
                    type="button"
                    tabIndex={-1}
                    animate={{ scale: langkah === "chatWa" ? [1, 0.94, 1] : 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25d366] py-2 text-[11px] font-semibold text-white sm:text-[12px]"
                  >
                    <IkonWa className="size-3.5" />
                    Pesan via WhatsApp
                  </motion.button>
                </div>
              </motion.aside>

              {/* jendela WhatsApp: pesan pesanan sudah terisi otomatis */}
              <AnimatePresence>
                {chatBuka && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 grid place-items-center bg-[#1b1410]/40 backdrop-blur-[2px]"
                  >
                    <motion.div
                      initial={{ scale: 0.9, y: 14 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      className="w-[70%] max-w-[280px] overflow-hidden rounded-2xl bg-[#efe7dd] shadow-jendela"
                    >
                      <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
                        <span className="grid size-6 place-items-center rounded-full bg-white/90">
                          <Biji />
                        </span>
                        <span className="text-left leading-tight">
                          <span className="block text-[11px] font-semibold">Kopi Senja</span>
                          <span className="block text-[9px] text-white/75">online</span>
                        </span>
                      </div>
                      <div className="space-y-2 p-2.5">
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 24 }}
                          className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-2.5 py-2 text-left text-[10px] leading-snug text-[#1f2c34] shadow-sm sm:text-[11px]"
                        >
                          <p>Halo Kopi Senja, saya mau pesan:</p>
                          <p>• Gayo 200g × 1</p>
                          <p>• Toraja 200g × 1</p>
                          <p className="font-semibold">Total {rp(produk[0].harga + produk[1].harga)}</p>
                          <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-[#667781]">
                            09.41
                            <Centang biru={langkah === "terkirim"} />
                          </span>
                        </motion.div>
                        <AnimatePresence>
                          {langkah === "terkirim" && (
                            <motion.p
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mx-auto w-fit rounded-full bg-white/80 px-2.5 py-1 text-[9px] font-medium text-[#1f9d6b] sm:text-[10px]"
                            >
                              Pesanan terkirim ke penjual
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                      <div className="flex items-center gap-2 bg-[#f0f2f5] px-2.5 py-1.5">
                        <span className="h-6 flex-1 rounded-full bg-white" />
                        <motion.span
                          className="grid size-6 place-items-center rounded-full bg-[#25d366] text-white"
                          animate={langkah === "chatWa" ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                          transition={{ duration: 0.6, repeat: langkah === "chatWa" ? Infinity : 0 }}
                        >
                          <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden="true">
                            <path d="M3 20.5V14l9-2-9-2V3.5L22 12 3 20.5Z" />
                          </svg>
                        </motion.span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* notifikasi di layar kecil (pengganti HP) */}
              <AnimatePresence>
                {langkah === "notif" && (
                  <motion.div
                    initial={{ y: -60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    className="absolute inset-x-3 top-3 lg:hidden"
                  >
                    <Notifikasi />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* kursor */}
              {!reduce && (
                <motion.div
                  className="pointer-events-none absolute top-0 left-0 z-20"
                  animate={{ x: kursor.x, y: kursor.y, opacity: kursor.tampil ? 1 : 0 }}
                  transition={{ x: { duration: 0.8, ease }, y: { duration: 0.8, ease }, opacity: { duration: 0.25 } }}
                >
                  <motion.svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    animate={{ scale: mengklik ? [1, 0.82, 1] : 1 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                    className="drop-shadow-[0_2px_3px_rgb(0_0_0/0.3)]"
                    aria-hidden="true"
                  >
                    <path d="M4 2l16 9-7 2-3 7L4 2Z" fill="#0f1f33" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                  </motion.svg>
                  <AnimatePresence>
                    {mengklik && (
                      <motion.span
                        className="absolute top-0 left-0 size-6 -translate-x-1/4 -translate-y-1/4 rounded-full border-2 border-[#0f1f33]/40"
                        initial={{ scale: 0.3, opacity: 1 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </div>

          {/* HP pemilik usaha */}
          <motion.div
            className="absolute right-[19%] bottom-5 hidden w-[160px] lg:block"
            initial={false}
            animate={
              langkah === "notif"
                ? { rotate: [-6, -3, -8, -4, -6], y: -12, opacity: 1 }
                : langkah === "terkirim"
                  ? { rotate: -6, y: 0, opacity: 1 }
                  : { rotate: -6, y: 340, opacity: 0 }
            }
            transition={langkah === "notif" ? { duration: 0.5, delay: 0.3 } : { type: "spring", stiffness: 110, damping: 20 }}
            aria-hidden="true"
          >
            <div className="rounded-[30px] bg-[#0f1f33] p-[6px] shadow-[0_30px_60px_-20px_rgb(16_24_40/0.6)]">
              <div className="relative h-[280px] overflow-hidden rounded-[24px] bg-gradient-to-b from-[#3d5a80] via-[#6d7fa8] to-[#c9a6b5]">
                <span className="absolute top-2 left-1/2 h-4 w-14 -translate-x-1/2 rounded-full bg-[#0f1f33]" />
                <p className="mt-9 text-center text-[34px] leading-none font-medium tracking-tight text-white/95">09.41</p>
                <p className="mt-1 text-center text-[10px] text-white/80">Rabu, 2 Desember</p>
                <AnimatePresence>
                  {langkah === "notif" && (
                    <motion.div
                      initial={{ y: -90, opacity: 0, scale: 0.9 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.15 }}
                      className="absolute inset-x-2 top-[118px]"
                    >
                      <Notifikasi kecil />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------ bagian kecil ------------------------------ */

function Notifikasi({ kecil = false }: { kecil?: boolean }) {
  return (
    <div className={`flex gap-2 rounded-2xl bg-white/90 shadow-jendela backdrop-blur ${kecil ? "p-2" : "p-2.5"}`}>
      <span className={`grid shrink-0 place-items-center rounded-lg bg-[#25d366] text-white ${kecil ? "size-7" : "size-8"}`}>
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
        </svg>
      </span>
      <span className="min-w-0 text-left">
        <span className="flex items-center justify-between gap-2">
          <span className="text-[10px] leading-tight font-bold text-tinta">Ani · Pesanan baru</span>
          <span className="text-[9px] text-redup">baru saja</span>
        </span>
        <span className="block text-[10px] leading-snug text-redup">
          Halo Kopi Senja, saya mau pesan Gayo dan Toraja. Total {rp(produk[0].harga + produk[1].harga)}.
        </span>
      </span>
    </div>
  );
}

function Tulang({ className }: { className: string }) {
  return <div className={`rounded-md bg-[#efe3d3] ${className}`} />;
}

function Gembok() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" fill="#12a57b" />
    </svg>
  );
}

function Biji() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="7" ry="9.5" transform="rotate(30 12 12)" fill="#3b2a20" />
      <path d="M9 4.5c3 4 3 11 6 15" stroke="#e8c37a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Keranjang() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3b2a20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
      <path d="M9 7V6a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

function Bintang() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.5l1.3-6.6L2.5 9.3l6.6-.8L12 2.5Z" fill="#f59e3b" />
    </svg>
  );
}

/** Foto latte dengan uap yang naik. */
function Cangkir() {
  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#e9c49a]">
      <Image
        src={ukuran(fotoKopi.latte, 640, 440)}
        alt={fotoKopi.latte.alt}
        fill
        unoptimized
        priority
        sizes="(min-width: 768px) 360px, 45vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      {[0, 1, 2].map((n) => (
        <motion.svg
          key={n}
          viewBox="0 0 20 60"
          className="absolute h-[34%] w-[8%]"
          style={{ left: `${44 + n * 6}%`, top: "4%" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 0.55, 0], y: [10, -8, -20] }}
          transition={{ duration: 3, repeat: Infinity, delay: n * 1, ease: "easeOut" }}
          aria-hidden="true"
        >
          <path d="M10 58 C2 46 18 38 10 26 C3 15 16 9 10 2" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </motion.svg>
      ))}
    </div>
  );
}

function IkonWa({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/** Tanda centang WhatsApp: abu-abu saat terkirim, biru saat dibaca. */
function Centang({ biru }: { biru: boolean }) {
  return (
    <svg viewBox="0 0 18 12" className="h-2.5 w-3.5" fill="none" aria-hidden="true">
      <path d="M1 6.5l3 3 6-7" stroke={biru ? "#53bdeb" : "#8696a0"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 9.5l1 0 6-7" stroke={biru ? "#53bdeb" : "#8696a0"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
