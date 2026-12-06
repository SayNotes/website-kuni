"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { TombolJeda } from "./TombolJeda";

/**
 * `nama` hanya label di bilah browser (bukan domain sungguhan) dan kunci React.
 * `demo` adalah situs demo asli di public/demo yang bisa dibuka penuh. `pratinjau` (opsional)
 * dipakai untuk kartu bila berbeda, misalnya undangan yang langsung dibuka tanpa sampul.
 */
type Contoh = { jenis: string; desk: string; nama: string; demo: string; pratinjau?: string };

const contoh: Contoh[] = [
  { jenis: "Toko online", desk: "Kategori, pencarian, dan keranjang yang terkirim ke WhatsApp", nama: "Rumpun Kopi", demo: "/demo/toko-online/index.html" },
  { jenis: "Company profile", desk: "5 halaman lengkap dengan SEO dan Google Maps", nama: "Griya Karya", demo: "/demo/company-profile/index.html" },
  { jenis: "Landing page", desk: "Satu halaman promo dengan form pemesanan", nama: "Dapur Ayuni", demo: "/demo/landing-page/index.html" },
  { jenis: "Klinik", desk: "Jadwal dokter, layanan, dan janji temu lewat WhatsApp", nama: "Klinik Sehati", demo: "/demo/klinik/index.html" },
  { jenis: "Sekolah", desk: "Profil, PPDB, berita, dan galeri dalam 7 halaman", nama: "SMA Cendekia", demo: "/demo/sekolah/index.html" },
  { jenis: "Properti", desk: "Listing rumah dengan saringan dan tanya lewat WhatsApp", nama: "Griya Asri", demo: "/demo/properti/index.html" },
  { jenis: "Travel & tur", desk: "Jadwal open trip, sisa kursi, dan paket perjalanan", nama: "Jelajah Nusa", demo: "/demo/travel/index.html" },
  { jenis: "Portofolio & CV", desk: "Karya pilihan, pengalaman kerja, dan unduh CV", nama: "Raka Aditya", demo: "/demo/portofolio/index.html" },
  { jenis: "Kursus", desk: "Kelas per usia, jadwal mingguan, dan daftar uji coba", nama: "Sanggar Coret", demo: "/demo/kursus/index.html" },
  { jenis: "Undangan digital", desk: "Animasi buka undangan, hitung mundur, dan konfirmasi kehadiran", nama: "Rani & Dimas", demo: "/demo/undangan/index.html", pratinjau: "/demo/undangan/index.html#isi" },
];

const N = contoh.length;
/** lama kartu demo tampil di tengah (ms), cukup untuk satu guliran turun penuh */
const DIAM_DEMO = 9000;
/** jarak terpendek (bertanda) dari kartu aktif, agar deretan berputar tanpa ujung */
const jarak = (i: number, aktif: number) => {
  let d = (i - aktif) % N;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
};

export function Contoh() {
  const [aktif, setAktif] = useState(0);
  const [jeda, setJeda] = useState(false);
  const [hover, setHover] = useState(false);
  const panggung = useRef<HTMLDivElement>(null);
  const terlihat = useInView(panggung, { margin: "-20% 0px" });
  // isi kartu (mockup situs) baru digambar saat bagian ini mendekati layar:
  // menghemat elemen DOM dan unduhan huruf khusus di pemuatan pertama.
  const dekat = useInView(panggung, { once: true, margin: "800px 0px" });
  const kurangiGerak = useReducedMotion();

  const geser = useCallback((arah: number) => setAktif((a) => (a + arah + N) % N), []);

  useEffect(() => {
    if (jeda || hover || !terlihat || kurangiGerak) return;
    // kartu demo ditahan lebih lama supaya gulirannya sempat sampai bawah
    const t = setTimeout(() => geser(1), DIAM_DEMO);
    return () => clearTimeout(t);
  }, [aktif, jeda, hover, terlihat, kurangiGerak, geser]);

  const c = contoh[aktif];

  return (
    <section id="contoh" className="py-24 md:py-36">
      <Reveal className="px-4">
        <h2 className="judul-bagian">
          Contoh tampilan
          <br className="hidden sm:block" /> yang bisa kami buat.
        </h2>
        <p className="sub-bagian">
          Dari toko kopi sampai sekolah. Hampir semua contoh bisa Anda buka dan coba sebagai website utuh. Nama usaha di sini fiktif, warna dan gaya disesuaikan dengan brand Anda.
        </p>
      </Reveal>

      <div className="relative mt-12 overflow-hidden">
        <div
          ref={panggung}
          role="region"
          aria-roledescription="carousel"
          aria-label="Contoh website"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") geser(1);
            if (e.key === "ArrowLeft") geser(-1);
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="relative mx-auto h-[500px] max-w-6xl rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-biru sm:h-[560px]"
        >
          <motion.div
            className="absolute inset-0"
            style={{ touchAction: "pan-y" }}
            onPanEnd={(_, info) => {
              if (info.offset.x < -40) geser(1);
              else if (info.offset.x > 40) geser(-1);
            }}
          >
            {contoh.map((k, i) => {
              const d = jarak(i, aktif);
              const jauh = Math.abs(d);
              return (
                <motion.div
                  key={k.nama}
                  aria-hidden={d !== 0}
                  onClick={() => d !== 0 && geser(d)}
                  className={`absolute top-1/2 left-1/2 -mt-[220px] -ml-[150px] h-[440px] w-[300px] terang overflow-hidden rounded-[16px] border border-garis bg-white shadow-[0_24px_50px_-18px_rgba(15,31,51,.28)] sm:-mt-[245px] sm:-ml-[168px] sm:h-[490px] sm:w-[336px] ${d !== 0 ? "cursor-pointer" : ""}`}
                  initial={false}
                  animate={{
                    x: `${d * 64}%`,
                    scale: d === 0 ? 1 : jauh === 1 ? 0.82 : 0.66,
                    opacity: jauh > 2 ? 0 : 1,
                  }}
                  transition={kurangiGerak ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 }}
                  style={{ zIndex: 10 - jauh, pointerEvents: jauh > 2 ? "none" : "auto" }}
                >
                  <BilahBrowser nama={k.nama} />
                  <div aria-hidden="true" className="relative h-[calc(100%-30px)] overflow-hidden text-[10px] leading-snug select-none">
                    {dekat && <PratinjauDemo src={k.pratinjau ?? k.demo} nama={k.nama} gulir={d === 0 && !kurangiGerak} />}
                  </div>
                  {/* kartu samping sedikit memudar agar kartu tengah menonjol */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-kanvas transition-opacity duration-500 dark:bg-[#081526]"
                    style={{ opacity: d === 0 ? 0 : jauh === 1 ? 0.35 : 0.55 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          <button
            type="button"
            onClick={() => geser(-1)}
            aria-label="Contoh sebelumnya"
            className="absolute top-1/2 left-3 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-permukaan text-tinta shadow-kartu transition-colors hover:bg-kanvas sm:left-6 sm:grid"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => geser(1)}
            aria-label="Contoh berikutnya"
            className="absolute top-1/2 right-3 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-permukaan text-tinta shadow-kartu transition-colors hover:bg-kanvas sm:right-6 sm:grid"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 px-4 text-center" aria-live="polite">
        <div>
          <p className="text-lg font-medium">{c.jenis}</p>
          <p className="text-[15px] text-redup">
            {c.desk}
          </p>
          {c.demo && (
            <a
              href={c.demo}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-biru underline-offset-4 hover:underline"
            >
              Buka demo {c.nama}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(tab baru)</span>
            </a>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-0.5">
            {contoh.map((k, i) => (
              <button
                key={k.nama}
                type="button"
                onClick={() => setAktif(i)}
                aria-label={`Contoh ${i + 1}: ${k.jenis}`}
                aria-current={i === aktif}
                className="grid h-6 min-w-6 place-items-center"
              >
                <span className={`block h-1.5 rounded-full transition-all ${i === aktif ? "w-6 bg-tinta" : "w-1.5 bg-tinta/20"}`} />
              </button>
            ))}
          </div>
          <TombolJeda jeda={jeda} onToggle={() => setJeda((j) => !j)} label="putaran contoh" />
        </div>
      </div>
    </section>
  );
}

/* ---------- bagian kecil ---------- */

/**
 * Halaman demo asli digambar selebar desktop (1280px) lalu diperkecil seukuran kartu
 * (300px di ponsel, 336px mulai sm). `inert` agar isi demo tidak bisa difokus dari kartu.
 * Saat `gulir` (kartu di tengah), halaman demo digulir pelan sampai bawah lalu kembali ke atas;
 * kartu lain diam di bagian atas.
 */
function PratinjauDemo({ src, nama, gulir }: { src: string; nama: string; gulir: boolean }) {
  const bingkai = useRef<HTMLIFrameElement>(null);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const win = bingkai.current?.contentWindow;
    const doc = bingkai.current?.contentDocument;
    if (!siap || !win || !doc) return;
    const ke = (y: number) => win.scrollTo({ top: y, behavior: "instant" });

    if (!gulir) {
      // kembali ke atas dengan halus saat kartu bergeser ke samping
      const c = animate(win.scrollY, 0, { duration: 0.5, ease: "easeOut", onUpdate: ke });
      return () => c.stop();
    }

    const jarak = doc.documentElement.scrollHeight - win.innerHeight;
    if (jarak <= 0) return;
    const turun = Math.min(Math.max(jarak / 450, 2.5), 6.5); // detik, ±450px halaman per detik
    const tahanAtas = 0.8, tahanBawah = 1.5, naik = 1.2;
    const total = tahanAtas + turun + tahanBawah + naik;
    const c = animate(0, [0, 0, jarak, jarak, 0], {
      duration: total,
      times: [0, tahanAtas / total, (tahanAtas + turun) / total, (total - naik) / total, 1],
      ease: ["linear", "easeInOut", "linear", "easeInOut"] as const,
      repeat: Infinity,
      onUpdate: ke,
    });
    return () => c.stop();
  }, [siap, gulir]);

  return (
    <div inert className="absolute inset-0">
      <iframe
        ref={bingkai}
        src={src}
        title={`Pratinjau website ${nama}`}
        loading="lazy"
        tabIndex={-1}
        onLoad={() => setSiap(true)}
        className="pointer-events-none absolute top-0 left-0 h-[1760px] w-[1280px] origin-top-left scale-[0.234375] border-0 bg-white sm:scale-[0.2625]"
      />
    </div>
  );
}

function BilahBrowser({ nama }: { nama: string }) {
  return (
    <div className="flex h-[30px] items-center gap-1.5 border-b border-garis bg-[#f2f5f9] px-3">
      <span className="size-2 rounded-full bg-[#ff6159]" />
      <span className="size-2 rounded-full bg-[#ffbd2e]" />
      <span className="size-2 rounded-full bg-[#28c941]" />
      <span className="mx-auto flex h-[18px] w-[62%] items-center justify-center truncate rounded-md bg-white text-[9.5px] text-redup">
        {nama}
      </span>
      <span className="w-[30px]" />
    </div>
  );
}

/* ---------- situs contoh ---------- */
