"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { WaIcon } from "./WaIcon";

/**
 * Animasi kecil untuk tiap panel "Cara kerja".
 * Tiap panel berputar melewati beberapa fase selama terlihat di layar,
 * berhenti saat di luar layar, dan langsung tampil lengkap jika pengguna
 * memilih "kurangi gerakan".
 */
function useFase(ref: RefObject<HTMLElement | null>, durasi: number[], jeda = 0) {
  const terlihat = useInView(ref, { margin: "-10% 0px" });
  const kurangiGerak = useReducedMotion();
  const [fase, setFase] = useState(0);
  const [mulai, setMulai] = useState(false);

  useEffect(() => {
    if (!terlihat || kurangiGerak) return;
    const t = setTimeout(
      () => {
        setMulai(true);
        setFase((f) => (f + 1) % durasi.length);
      },
      durasi[fase] + (mulai ? 0 : jeda),
    );
    return () => clearTimeout(t);
  }, [fase, terlihat, kurangiGerak, durasi, jeda, mulai]);

  return { fase: kurangiGerak ? durasi.length - 1 : fase, diam: !!kurangiGerak };
}

const pegas = { type: "spring", stiffness: 420, damping: 30 } as const;

function Tangan({ tampil, children, className }: { tampil: boolean; children: ReactNode; className: string }) {
  return (
    <motion.span
      className={`absolute font-tangan text-lg text-biru ${className}`}
      initial={false}
      animate={{ clipPath: tampil ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)", opacity: tampil ? 1 : 0 }}
      transition={{ duration: tampil ? 0.9 : 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.span>
  );
}

/* ---------- 1. Konsultasi: chat WhatsApp ---------- */

const DURASI_CHAT = [700, 1000, 1400, 1000, 3200];

export function IlusChat({ urutan = 0 }: { urutan?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { fase } = useFase(ref, DURASI_CHAT, urutan * 450);
  const kirim = fase >= 1;
  const mengetik = fase === 2;
  const balas = fase >= 3;

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col justify-center gap-2.5 px-5 pb-6">
      <motion.div
        className="relative ml-auto max-w-[85%] origin-bottom-right rounded-2xl rounded-br-md bg-[#d9fdd3] px-3 py-2 pb-3.5 text-[12px] leading-snug text-tinta shadow-kartu"
        initial={false}
        animate={{ opacity: kirim ? 1 : 0, scale: kirim ? 1 : 0.85, y: kirim ? 0 : 8 }}
        transition={pegas}
      >
        Halo, saya mau bikin website untuk toko kue.
        <Centang2 baca={balas} />
      </motion.div>

      <div className="relative max-w-[85%]">
        <AnimatePresence>
          {mengetik && (
            <motion.span
              key="ketik"
              className="absolute top-0 left-0 flex gap-1 rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-kartu"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              {[0, 1, 2].map((k) => (
                <motion.span
                  key={k}
                  className="size-1.5 rounded-full bg-redup/60"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: k * 0.12 }}
                />
              ))}
            </motion.span>
          )}
        </AnimatePresence>
        <motion.div
          className="origin-bottom-left rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[12px] leading-snug text-tinta shadow-kartu"
          initial={false}
          animate={{ opacity: balas ? 1 : 0, scale: balas ? 1 : 0.85, y: balas ? 0 : 8 }}
          transition={pegas}
        >
          Siap! Untuk toko kue cocok paket Toko Online. Boleh lihat menunya?
        </motion.div>
      </div>

      <span className="mt-1 flex items-center gap-1.5 text-[11px] text-redup">
        <WaIcon className="size-3.5 text-wa" />
        {mengetik ? "Webkuni sedang mengetik…" : "WhatsApp"}
      </span>
      <Tangan tampil={fase >= 4} className="right-5 bottom-3 -rotate-3">
        gratis, tanpa kewajiban
      </Tangan>
    </div>
  );
}

function Centang2({ baca }: { baca: boolean }) {
  return (
    <svg width="14" height="9" viewBox="0 0 16 10" aria-hidden className="absolute right-2 bottom-1">
      <motion.g initial={false} animate={{ stroke: baca ? "#34b7f1" : "#8696a0" }} transition={{ duration: 0.3 }} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 5.5 3.8 8.2 9 1.8" />
        <path d="M6.5 7.6 7.2 8.2 12.5 1.8" />
      </motion.g>
    </svg>
  );
}

/* ---------- 2. DP 50%: invoice berubah jadi lunas DP ---------- */

const DURASI_INVOICE = [500, 900, 1100, 1300, 3000];

export function IlusInvoice({ urutan = 0 }: { urutan?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { fase } = useFase(ref, DURASI_INVOICE, urutan * 450);
  const kartu = fase >= 1;
  const baris = fase >= 2;
  const lunas = fase >= 3;

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center px-5">
      <motion.div
        className="w-full max-w-[230px] rounded-xl bg-white p-3.5 text-[11px] shadow-jendela"
        initial={false}
        animate={{ opacity: kartu ? 1 : 0, y: kartu ? 0 : 14 }}
        transition={pegas}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono whitespace-nowrap text-redup">Invoice WK-0142</span>
          <span className="relative grid shrink-0 whitespace-nowrap">
            <AnimatePresence initial={false} mode="popLayout">
              {lunas ? (
                <motion.span
                  key="lunas"
                  className="flex items-center gap-1 rounded-full bg-hijau/12 px-2 py-0.5 font-medium text-hijau"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={pegas}
                >
                  <svg width="9" height="9" viewBox="0 0 12 12" aria-hidden>
                    <motion.path
                      d="M2 6.5 5 9l5-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.35, delay: 0.1 }}
                    />
                  </svg>
                  DP diterima
                </motion.span>
              ) : (
                <motion.span
                  key="tunggu"
                  className="rounded-full bg-[#fff4dc] px-2 py-0.5 font-medium text-[#a16207]"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={pegas}
                >
                  Menunggu DP
                </motion.span>
              )}
            </AnimatePresence>
            {/* cincin kecil saat DP masuk */}
            <AnimatePresence>
              {fase === 3 && (
                <motion.span
                  key="cincin"
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-hijau"
                  initial={{ opacity: 0.7, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.6 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                />
              )}
            </AnimatePresence>
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <motion.div
            className="flex justify-between"
            initial={false}
            animate={{ opacity: baris ? 1 : 0, x: baris ? 0 : -6 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-redup">Company Profile</span>
            <span>Rp699.000</span>
          </motion.div>
          <motion.div
            className="-mx-1.5 flex justify-between rounded-md border-t border-dashed border-garis px-1.5 pt-1.5 pb-0.5 font-medium"
            initial={false}
            animate={{
              opacity: baris ? 1 : 0,
              x: baris ? 0 : -6,
              backgroundColor: fase === 3 ? "rgba(18,165,123,0.10)" : "rgba(18,165,123,0)",
            }}
            transition={{ duration: 0.3, delay: baris && fase === 2 ? 0.12 : 0 }}
          >
            <span>DP 50%</span>
            <span>Rp349.500</span>
          </motion.div>
        </div>
      </motion.div>
      <Tangan tampil={fase >= 4} className="right-5 bottom-3 rotate-3">
        sisanya setelah Anda setuju
      </Tangan>
    </div>
  );
}

/* ---------- 3. Review: kursor memberi catatan, revisi diterapkan ---------- */

const DURASI_REVIEW = [700, 700, 900, 700, 1000, 2800];

export function IlusReview({ urutan = 0 }: { urutan?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { fase, diam } = useFase(ref, DURASI_REVIEW, urutan * 450);
  const selesai = fase >= 5;

  // posisi kursor (px, relatif ke kartu pratinjau)
  const posisi = [
    { x: 196, y: 120 },
    { x: 46, y: 14 },
    { x: 46, y: 14 },
    { x: 120, y: 52 },
    { x: 120, y: 52 },
    { x: 196, y: 120 },
  ][fase];

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center px-6">
      <div className="relative w-full max-w-[220px] rounded-xl bg-white p-3 shadow-jendela">
        <motion.div
          className="mb-2 h-2 rounded-full bg-biru"
          initial={false}
          animate={{ width: selesai ? 96 : 64 }}
          transition={pegas}
        />
        <div className="relative h-16 overflow-hidden rounded-lg bg-awan">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#f6d2b0] to-[#e9a27a]"
            initial={false}
            animate={{ opacity: selesai ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <svg viewBox="0 0 60 30" className="absolute right-2 bottom-1 h-8 w-16" aria-hidden>
              <circle cx="44" cy="9" r="4" fill="#fff7ec" />
              <path d="M0 30 18 12l10 10 8-6 14 14Z" fill="#c9714a" />
            </svg>
          </motion.div>
        </div>
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-garis" />
          <div className="h-1.5 w-2/3 rounded-full bg-garis" />
        </div>

        <Pin className="-top-3 -right-4" n={1} text="Logo lebih besar" tampil={fase >= 2} selesai={selesai} />
        <Pin className="top-12 -left-6" n={2} text="Ganti foto ini" tampil={fase >= 4} selesai={selesai} />

        {!diam && (
          <motion.div
            className="pointer-events-none absolute top-0 left-0 z-20"
            initial={false}
            animate={{ x: posisi.x, y: posisi.y, opacity: fase === 0 || fase === 5 ? 0 : 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
          >
            <AnimatePresence>
              {(fase === 2 || fase === 4) && (
                <motion.span
                  key={`klik-${fase}`}
                  className="absolute -top-2 -left-2 size-4 rounded-full bg-biru/30"
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </AnimatePresence>
            <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden className="drop-shadow-[0_1px_1px_rgba(0,0,0,.25)]">
              <path d="M1 1v13.5l3.6-3.3 2.6 5.8 2.4-1.1-2.6-5.7H12L1 1Z" fill="#0f1f33" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Pin({ className, n, text, tampil, selesai }: { className: string; n: number; text: string; tampil: boolean; selesai: boolean }) {
  return (
    <motion.span
      className={`absolute z-10 flex items-center gap-1.5 rounded-full bg-white py-1 pr-2.5 pl-1 text-[11px] whitespace-nowrap shadow-jendela ${className}`}
      initial={false}
      animate={{ opacity: tampil ? 1 : 0, scale: tampil ? 1 : 0.6 }}
      transition={pegas}
    >
      <motion.span
        className="grid size-4 place-items-center rounded-full text-[9px] font-semibold text-white"
        initial={false}
        animate={{ backgroundColor: selesai ? "#12a57b" : "#2364aa" }}
        transition={{ duration: 0.3 }}
      >
        {selesai ? (
          <svg width="8" height="8" viewBox="0 0 12 12" aria-hidden>
            <path d="M2 6.5 5 9l5-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </svg>
        ) : (
          n
        )}
      </motion.span>
      <span className={selesai ? "text-redup line-through decoration-redup/50" : ""}>{text}</span>
    </motion.span>
  );
}

/* ---------- 4. Online: halaman dimuat, lalu pesanan pertama masuk ---------- */

const DURASI_ONLINE = [1200, 900, 900, 3000];

export function IlusOnline({ urutan = 0 }: { urutan?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { fase, diam } = useFase(ref, DURASI_ONLINE, urutan * 450);
  const isi = fase >= 1;
  const online = fase >= 2;
  const pesanan = fase >= 3;
  const ubin = ["#f6dcc4", "#f1c7ad", "#f6dcc4"];

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center px-5">
      <div className="w-full max-w-[230px] overflow-hidden rounded-xl bg-white shadow-jendela">
        <div className="relative flex items-center gap-1.5 border-b border-garis bg-kanvas px-2.5 py-2">
          <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" fill="#1f9d6b" />
          </svg>
          <span className="text-[11px] text-redup">tokoanda.com</span>
          {!diam && (
            <motion.span
              className="absolute bottom-0 left-0 h-[2px] bg-biru"
              initial={false}
              animate={fase === 0 ? { width: ["0%", "100%"], opacity: 1 } : { width: "100%", opacity: 0 }}
              transition={fase === 0 ? { duration: 1.1, ease: "easeInOut" } : { duration: 0.3 }}
            />
          )}
        </div>
        <div className="space-y-1.5 p-3">
          <motion.div
            className="h-2.5 w-3/4 rounded-full"
            initial={false}
            animate={{ backgroundColor: isi ? "rgba(15,31,51,0.8)" : "rgba(219,228,238,1)" }}
            transition={{ duration: 0.3 }}
          />
          <div className="h-1.5 w-1/2 rounded-full bg-garis" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {ubin.map((w, k) => (
              <motion.div
                key={k}
                className="aspect-square rounded-md"
                initial={false}
                animate={{ backgroundColor: isi ? w : "#eef2f7", scale: isi ? 1 : 0.92 }}
                transition={{ ...pegas, delay: isi && fase === 1 ? k * 0.08 : 0 }}
              />
            ))}
          </div>
        </div>
      </div>

      <motion.span
        className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium shadow-kartu"
        initial={false}
        animate={{ opacity: online ? 1 : 0, scale: online ? 1 : 0.7, y: online ? 0 : -4 }}
        transition={pegas}
      >
        <span className="relative grid size-1.5 place-items-center">
          {online && !diam && (
            <motion.span
              className="absolute size-1.5 rounded-full bg-hijau"
              animate={{ scale: [1, 2.6], opacity: [0.6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
          <span className="size-1.5 rounded-full bg-hijau" />
        </span>
        Online
      </motion.span>

      <motion.span
        className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-white py-1.5 pr-3 pl-1.5 text-[11px] whitespace-nowrap shadow-jendela"
        initial={false}
        animate={{ opacity: pesanan ? 1 : 0, y: pesanan ? 0 : 10 }}
        transition={pegas}
      >
        <span className="grid size-5 place-items-center rounded-full bg-wa/15 text-wa">
          <WaIcon className="size-3" />
        </span>
        <span>
          <span className="font-medium">Pesanan pertama</span>
          <span className="text-redup"> baru masuk</span>
        </span>
      </motion.span>
    </div>
  );
}
