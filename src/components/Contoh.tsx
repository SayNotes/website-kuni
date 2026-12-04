"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { fotoContoh as F, ukuran } from "@/lib/foto";
import { Reveal } from "./Reveal";
import { TombolJeda } from "./TombolJeda";

/* Huruf khusus kartu contoh (file di public/fonts, lisensi SIL OFL). Dimuat hanya saat dipakai. */
const ANTON: CSSProperties = { fontFamily: "KuniAnton, Impact, sans-serif" };
const SERIF: CSSProperties = { fontFamily: "KuniFraunces, Georgia, serif" };

/** `nama` hanya label di bilah browser (bukan domain sungguhan) dan kunci React. */
type Contoh = { jenis: string; desk: string; nama: string; Situs: () => ReactNode };

const contoh: Contoh[] = [
  { jenis: "Toko online", desk: "Katalog produk, pesanan masuk ke WhatsApp", nama: "Langkah", Situs: SitusLangkah },
  { jenis: "Klinik", desk: "Jadwal dokter dan janji temu online", nama: "Klinik Sehati", Situs: SitusKlinik },
  { jenis: "Undangan digital", desk: "Hitung mundur, RSVP, dan peta lokasi", nama: "Rani & Dimas", Situs: SitusUndangan },
  { jenis: "Properti", desk: "Listing rumah dan jadwal survei", nama: "Griya Asri", Situs: SitusGriya },
  { jenis: "Sekolah", desk: "Pendaftaran siswa baru dan pengumuman", nama: "SMA Cendekia", Situs: SitusSekolah },
  { jenis: "Travel & tur", desk: "Paket trip dan jadwal keberangkatan", nama: "Jelajah Nusa", Situs: SitusTravel },
  { jenis: "Company profile", desk: "Profil kontraktor dan layanan", nama: "Arsa Konstruksi", Situs: SitusArsa },
  { jenis: "Portofolio", desk: "Galeri karya dan paket foto", nama: "Nadia Lens", Situs: SitusNadia },
  { jenis: "Startup teknologi", desk: "Landing page produk digital", nama: "Nimbus", Situs: SitusNimbus },
];

const N = contoh.length;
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
    const t = setInterval(() => geser(1), 3800);
    return () => clearInterval(t);
  }, [jeda, hover, terlihat, kurangiGerak, geser]);

  const c = contoh[aktif];

  return (
    <section id="contoh" className="py-24 md:py-36">
      <Reveal className="px-4">
        <h2 className="judul-bagian">
          Contoh tampilan
          <br className="hidden sm:block" /> yang bisa kami buat.
        </h2>
        <p className="sub-bagian">
          Dari toko sepatu sampai sekolah. Nama usaha di sini fiktif, warna dan gaya disesuaikan dengan brand Anda.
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
                    {dekat && <k.Situs />}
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

type FotoT = (typeof F)[keyof typeof F];

function Foto({ foto, className = "", pos, style, w = 340, h = 420 }: { foto: FotoT; className?: string; pos?: string; style?: CSSProperties; w?: number; h?: number }) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden ${className}`} style={style}>
      <Image
        src={ukuran(foto, w * 2, h * 2)}
        alt={foto.alt}
        fill
        unoptimized
        sizes={`${w}px`}
        draggable={false}
        className="object-cover"
        style={pos ? { objectPosition: pos } : undefined}
      />
    </div>
  );
}

function Nav({ logo, links, aksi, warna, className = "" }: { logo: ReactNode; links?: string[]; aksi?: ReactNode; warna: string; className?: string }) {
  return (
    <div className={`relative z-10 flex h-11 items-center justify-between px-4 ${className}`} style={{ color: warna }}>
      <span className="flex items-center gap-1.5">{logo}</span>
      <span className="flex items-center gap-3 text-[9.5px]">
        {links?.map((l) => (
          <span key={l} className="opacity-75 max-sm:[&:nth-child(3)]:hidden">
            {l}
          </span>
        ))}
        {aksi}
      </span>
    </div>
  );
}

function Tombol({ children, bg, fg = "#fff", className = "" }: { children: ReactNode; bg: string; fg?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-full px-3.5 py-2 text-[10px] font-semibold whitespace-nowrap ${className}`} style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}

function IkonWa() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden className="mr-1 shrink-0">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.7-.1 1.3Z"
      />
    </svg>
  );
}

/* ---------- situs contoh ---------- */

function SitusLangkah() {
  const produk = [
    { foto: F.sepatuHijau, nama: "Court Hijau", harga: "Rp549rb" },
    { foto: F.sepatuPastel, nama: "Pastel Low", harga: "Rp399rb" },
    { foto: F.sepatuPutih, nama: "Daily Putih", harga: "Rp429rb" },
  ];
  return (
    <div className="h-full bg-[#f6f1ea] text-[#1a1714]">
      <Nav
        warna="#1a1714"
        logo={<span className="text-[15px] leading-none" style={ANTON}>LANGKAH</span>}
        links={["Pria", "Wanita", "Diskon"]}
        aksi={
          <span className="relative">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="absolute -top-1 -right-1.5 grid size-3 place-items-center rounded-full bg-[#ff5b1f] text-[7px] font-bold text-white">2</span>
          </span>
        }
      />
      <div className="relative mx-3 h-[235px] overflow-hidden rounded-[12px] bg-[#ff5b1f] sm:h-[268px]">
        <Foto foto={F.sepatuMerah} className="absolute right-0 bottom-0 h-[66%] w-[64%] rounded-tl-[90px]" pos="50% 55%" w={260} h={200} />
        <div className="relative p-4">
          <p className="text-[9px] font-semibold tracking-wide">KOLEKSI LARI 2026</p>
          <p className="mt-1 text-[44px] leading-[0.88] sm:text-[50px]" style={ANTON}>
            LARI
            <br />
            LEBIH
            <br />
            JAUH.
          </p>
        </div>
        <div className="absolute bottom-3 left-4">
          <p className="text-[9.5px] font-medium">Runner Merah</p>
          <p className="text-[17px] leading-tight" style={ANTON}>
            Rp489.000
          </p>
        </div>
      </div>
      <div className="mx-3 mt-2.5">
        <Tombol bg="#1a1714" className="w-full rounded-[10px] py-2.5">
          <IkonWa /> Pesan via WhatsApp
        </Tombol>
      </div>
      <div className="mt-3 flex items-baseline justify-between px-3.5">
        <p className="text-[11px] font-semibold">Terlaris minggu ini</p>
        <p className="text-[9px] opacity-60">Lihat semua</p>
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-2 px-3">
        {produk.map((p) => (
          <div key={p.nama}>
            <Foto foto={p.foto} className="h-[70px] rounded-[8px] bg-white" w={100} h={70} />
            <p className="mt-1 text-[9px] font-medium">{p.nama}</p>
            <p className="text-[9px] text-[#c2410c]">{p.harga}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SitusKlinik() {
  return (
    <div className="h-full bg-white text-[#0d4a44]">
      <Nav
        warna="#0d4a44"
        logo={<span className="text-[16px] leading-none font-semibold tracking-[-0.06em]">sehati.</span>}
        links={["Layanan", "Dokter", "Lokasi"]}
        aksi={<Tombol bg="#0d4a44" className="px-2.5 py-1.5">Buat janji</Tombol>}
      />
      <div className="relative mx-3 h-[214px] overflow-hidden rounded-[14px] bg-[#dcefe8] sm:h-[240px]">
        <div className="relative z-10 w-[56%] p-4">
          <p className="text-[24px] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[27px]">Periksa tanpa antre lama.</p>
          <p className="mt-2 text-[9.5px] text-[#3c6f68]">Daftar online, datang sesuai jam yang Anda pilih.</p>
          <Tombol bg="#0d4a44" className="mt-3">Pilih jadwal</Tombol>
        </div>
        <Foto foto={F.dokter} className="absolute right-3 bottom-0 h-[86%] w-[44%] rounded-t-[200px]" pos="62% 20%" w={150} h={200} />
        <span className="absolute bottom-3 left-4 z-10 rounded-full bg-white px-2 py-1 text-[8.5px] font-medium">
          <span className="mr-1 inline-block size-1.5 rounded-full bg-[#22c55e] align-middle" />
          Buka hari ini, 08.00–21.00
        </span>
      </div>
      <p className="mt-3.5 px-4 text-[11px] font-semibold">Jadwal dokter hari ini</p>
      <div className="mt-1.5 divide-y divide-[#e5efec] px-4">
        {[
          ["dr. Andi Wijaya", "Dokter umum", "08.00–14.00"],
          ["drg. Maya Lestari", "Dokter gigi", "15.00–21.00"],
          ["dr. Rina Kusuma, Sp.A", "Dokter anak", "16.00–20.00"],
        ].map(([n, s, j]) => (
          <div key={n} className="flex items-center justify-between py-2">
            <span>
              <span className="block text-[10px] font-semibold">{n}</span>
              <span className="text-[8.5px] text-[#5b8a83]">{s}</span>
            </span>
            <span className="rounded-full bg-[#eef7f4] px-2 py-0.5 text-[8.5px] font-medium tabular-nums">{j}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SitusUndangan() {
  return (
    <div className="h-full bg-[#f8f1e8] text-[#5a2f34]" style={SERIF}>
      <div className="relative h-[58%]">
        <Foto foto={F.pengantin} className="absolute inset-0" pos="45% 30%" w={340} h={280} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,22,18,.55)_0%,rgba(40,22,18,0)_35%,rgba(40,22,18,0)_55%,rgba(248,241,232,1)_100%)]" />
        <Nav
          warna="#fbf2e6"
          logo={<span className="text-[13px] italic">R &amp; D</span>}
          links={["Mempelai", "Acara", "Galeri"]}
          aksi={<span className="font-sans text-[9.5px] font-semibold">RSVP</span>}
          className="font-sans"
        />
      </div>
      <div className="-mt-16 relative text-center">
        <p className="text-[10px] tracking-[0.2em]">THE WEDDING OF</p>
        <p className="mt-1 text-[40px] leading-none font-light italic sm:text-[44px]">Rani &amp; Dimas</p>
        <p className="mt-2 text-[12px]">Sabtu, 12 Desember 2026</p>
        <div className="mt-3 flex justify-center gap-1.5">
          {[
            ["08", "hari"],
            ["14", "jam"],
            ["32", "menit"],
            ["05", "detik"],
          ].map(([n, l]) => (
            <span key={l} className="w-11 border-y border-[#5a2f34]/25 py-1">
              <span className="block text-[16px] font-light tabular-nums">{n}</span>
              <span className="block text-[8px] italic opacity-70">{l}</span>
            </span>
          ))}
        </div>
        <div className="mt-3.5 flex justify-center gap-1.5 font-sans">
          <Tombol bg="#5a2f34" fg="#fbf2e6">Konfirmasi hadir</Tombol>
          <Tombol bg="transparent" fg="#5a2f34" className="border border-[#5a2f34]/30">Buka peta</Tombol>
        </div>
      </div>
    </div>
  );
}

function SitusGriya() {
  return (
    <div className="h-full bg-white text-[#17251c]">
      <Nav
        warna="#17251c"
        logo={
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#2f7d4f" aria-hidden>
              <path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3L12 3Z" />
            </svg>
            <span className="text-[12px] font-semibold">Griya Asri</span>
          </>
        }
        links={["Dijual", "Disewa", "KPR"]}
        aksi={<Tombol bg="#2f7d4f" className="px-2.5 py-1.5">Hubungi</Tombol>}
      />
      <div className="relative mx-3 h-[214px] overflow-hidden rounded-[14px] sm:h-[244px]">
        <Foto foto={F.rumah} className="absolute inset-0" pos="50% 60%" w={320} h={244} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-white px-2 py-0.5 text-[8.5px] font-semibold text-[#2f7d4f]">Siap huni</span>
        <div className="absolute inset-x-4 bottom-3.5 text-white">
          <p className="text-[34px] leading-[0.9] sm:text-[38px]" style={ANTON}>
            ASRI RESIDENCE
          </p>
          <div className="mt-1.5 flex items-end justify-between">
            <p className="text-[9.5px] opacity-85">Sleman, Yogyakarta. 3 KT, 2 KM, LT 120 m²</p>
            <p className="text-[15px] font-semibold">Rp1,25 M</p>
          </div>
        </div>
      </div>
      <div className="mx-3 mt-2.5 flex gap-2">
        <Tombol bg="#17251c" className="flex-1 rounded-[10px] py-2.5">Jadwalkan survei</Tombol>
        <Tombol bg="#eef5f0" fg="#2f7d4f" className="flex-1 rounded-[10px] py-2.5">Simulasi KPR</Tombol>
      </div>
      <p className="mt-3 px-4 text-[11px] font-semibold">Rumah lain di sekitar</p>
      <div className="mt-1.5 flex items-center gap-2.5 px-4">
        <Foto foto={F.rumah2} className="h-12 w-16 shrink-0 rounded-[8px]" w={64} h={48} />
        <span className="flex-1">
          <span className="block text-[10px] font-semibold">Taman Hijau, Bantul</span>
          <span className="text-[8.5px] text-[#5b6a60]">2 KT, LT 90 m²</span>
        </span>
        <span className="text-[11px] font-semibold">Rp890 jt</span>
      </div>
    </div>
  );
}

function SitusSekolah() {
  return (
    <div className="h-full bg-white text-[#16244f]">
      <div className="bg-[#173287] text-white">
        <Nav
          warna="#fff"
          logo={
            <>
              <svg width="12" height="13" viewBox="0 0 24 26" aria-hidden>
                <path d="M12 1 2 5v7c0 6 4.3 11 10 13 5.7-2 10-7 10-13V5L12 1Z" fill="#f6b80b" />
              </svg>
              <span className="text-[11.5px] font-semibold">SMA Cendekia</span>
            </>
          }
          links={["Profil", "Berita", "Kontak"]}
        />
        <div className="relative h-[200px] overflow-hidden sm:h-[226px]">
          <div className="relative z-10 px-4 pt-2">
            <p className="text-[62px] leading-[0.86] text-[#f6b80b] sm:text-[70px]" style={ANTON}>
              PPDB
            </p>
            <p className="text-[20px] leading-none" style={ANTON}>
              2027/2028
            </p>
            <p className="mt-2 w-[52%] text-[9.5px] text-white/75">Gelombang 1 dibuka sampai 31 Januari.</p>
            <Tombol bg="#f6b80b" fg="#16244f" className="mt-3">Daftar online</Tombol>
          </div>
          <Foto foto={F.kelas} className="absolute top-3 right-0 bottom-0 w-[46%] rounded-tl-[60px]" pos="60% 40%" w={160} h={220} />
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-[#e6eaf4] border-b border-[#e6eaf4] text-center">
        {[
          ["A", "Akreditasi"],
          ["24", "Ekstrakurikuler"],
          ["50%", "Kuota beasiswa"],
        ].map(([n, l]) => (
          <div key={l} className="py-2.5">
            <p className="text-[18px] leading-none" style={ANTON}>
              {n}
            </p>
            <p className="mt-1 text-[8.5px] text-[#5b6a92]">{l}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 px-4 text-[11px] font-semibold">Pengumuman</p>
      <div className="mt-1 px-4">
        {[
          ["2 Des", "Jadwal tes masuk gelombang 1"],
          ["28 Nov", "Pembagian rapor semester ganjil"],
          ["20 Nov", "Juara 1 OSN Kimia tingkat provinsi"],
        ].map(([d, t]) => (
          <div key={t} className="flex gap-3 border-b border-[#eef1f7] py-1.5 text-[9.5px]">
            <span className="w-9 shrink-0 text-[#5b6a92] tabular-nums">{d}</span>
            <span className="truncate">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SitusTravel() {
  return (
    <div className="h-full bg-white text-[#0b2a42]">
      <div className="relative h-[262px] sm:h-[296px]">
        <Foto foto={F.pantai} className="absolute inset-0" pos="50% 50%" w={340} h={300} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,30,48,.6)_0%,rgba(4,30,48,0)_45%)]" />
        <Nav
          warna="#fff"
          logo={<span className="text-[13px] font-bold tracking-[-0.04em]">jelajah nusa</span>}
          links={["Trip", "Galeri", "Tentang"]}
        />
        <div className="relative px-4 pt-2 text-white">
          <p className="text-[9.5px] font-medium opacity-90">Open trip dari Sanur, setiap Sabtu</p>
          <p className="mt-0.5 text-[48px] leading-[0.88] sm:text-[54px]" style={ANTON}>
            NUSA
            <br />
            PENIDA
          </p>
        </div>
        <div className="absolute inset-x-3 -bottom-7 flex items-center justify-between rounded-[12px] bg-white p-3 shadow-[0_12px_30px_-10px_rgba(4,30,48,.35)]">
          <span>
            <span className="block text-[8.5px] text-[#5a7086]">Sabtu, 21 Desember</span>
            <span className="text-[15px] font-semibold">
              Rp450rb<span className="text-[9px] font-normal text-[#5a7086]"> / orang</span>
            </span>
          </span>
          <Tombol bg="#0e7490">Pesan trip</Tombol>
        </div>
      </div>
      <p className="mt-10 px-4 text-[11px] font-semibold">Trip lainnya</p>
      <div className="mt-1.5 grid grid-cols-2 gap-2 px-3">
        {[
          { foto: F.sawah, nama: "Ubud & Tegalalang", harga: "Rp350rb" },
          { foto: F.pura, nama: "Bedugul sehari", harga: "Rp390rb" },
        ].map((t) => (
          <div key={t.nama} className="relative h-[78px] overflow-hidden rounded-[10px]">
            <Foto foto={t.foto} className="absolute inset-0" w={160} h={80} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <span className="absolute bottom-1.5 left-2 text-white">
              <span className="block text-[9.5px] font-semibold">{t.nama}</span>
              <span className="text-[8.5px] opacity-85">{t.harga}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SitusArsa() {
  return (
    <div className="h-full bg-[#f6f4ee] text-[#1a1a18]">
      <Nav
        warna="#1a1a18"
        logo={
          <>
            <span className="grid h-5 place-items-center bg-[#f3b800] px-1.5 text-[12px] leading-none" style={ANTON}>
              ARSA
            </span>
            <span className="text-[10px] text-[#66655e]">Konstruksi</span>
          </>
        }
        links={["Proyek", "Layanan", "Kontak"]}
      />
      <div className="relative h-[222px] overflow-hidden bg-[#f3b800] sm:h-[250px]">
        <div className="relative z-10 w-[60%] p-4">
          <p className="text-[40px] leading-[0.9] sm:text-[45px]" style={ANTON}>
            BANGUN
            <br />
            TEPAT
            <br />
            WAKTU.
          </p>
          <p className="mt-2 text-[9.5px]">Rumah, ruko, dan gudang di Semarang. Sesuai RAB, bergaransi.</p>
        </div>
        <Foto
          foto={F.crane}
          className="absolute top-0 right-0 bottom-0 w-[42%]"
          pos="50% 30%"
          style={{ filter: "grayscale(1) contrast(1.15)" }}
          w={140}
          h={250}
        />
      </div>
      <div className="grid grid-cols-3 bg-[#1a1a18] text-center text-[#f6f4ee]">
        {[
          ["120+", "proyek selesai"],
          ["15 th", "pengalaman"],
          ["1 th", "garansi"],
        ].map(([n, l]) => (
          <div key={l} className="py-2.5">
            <p className="text-[18px] leading-none text-[#f3b800]" style={ANTON}>
              {n}
            </p>
            <p className="mt-1 text-[8.5px] opacity-75">{l}</p>
          </div>
        ))}
      </div>
      <div className="px-4 pt-2">
        {["Bangun rumah baru", "Renovasi dan interior", "Ruko dan gudang"].map((s) => (
          <div key={s} className="flex items-center justify-between border-b border-[#e2dfd4] py-2 text-[10px] font-medium">
            {s}
            <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden>
              <path d="M3 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

function SitusNadia() {
  return (
    <div className="h-full bg-[#f3eee6] text-[#1d1b17]">
      <Nav
        warna="#1d1b17"
        logo={<span className="text-[14px] italic" style={SERIF}>Nadia Lens</span>}
        links={["Karya", "Paket", "Tentang"]}
        aksi={<span className="border-b border-current pb-px text-[9.5px] font-semibold">Kontak</span>}
      />
      <p className="px-4 pt-1 text-[27px] leading-[1.02] font-light tracking-[-0.01em] sm:text-[30px]" style={SERIF}>
        Foto yang <span className="italic">terasa</span> seperti hari itu.
      </p>
      <p className="mt-1.5 px-4 text-[9.5px] text-[#6d665a]">Prewedding, produk, dan acara di Bandung.</p>
      <div className="mt-3 grid h-[200px] grid-cols-5 gap-1.5 px-3 sm:h-[232px]">
        <Foto foto={F.prewed} className="col-span-3 rounded-[4px]" w={190} h={232} />
        <div className="col-span-2 grid gap-1.5">
          <Foto foto={F.fotografer} className="rounded-[4px]" pos="50% 30%" w={120} h={115} />
          <Foto foto={F.sepatuMerah} className="rounded-[4px]" w={120} h={115} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between px-4">
        <span>
          <span className="block text-[8.5px] text-[#6d665a]">Paket prewedding</span>
          <span className="text-[14px]" style={SERIF}>
            mulai Rp750rb
          </span>
        </span>
        <Tombol bg="#1d1b17" fg="#f3eee6">Lihat paket</Tombol>
      </div>
    </div>
  );
}

function SitusNimbus() {
  const batang = [34, 48, 40, 62, 55, 78, 92];
  return (
    <div className="h-full bg-white text-[#0d1530]">
      <Nav
        warna="#0d1530"
        logo={
          <>
            <span className="size-3.5 rounded-[4px] bg-[#2550f5]" />
            <span className="text-[13px] font-semibold tracking-[-0.04em]">nimbus</span>
          </>
        }
        links={["Fitur", "Harga", "Masuk"]}
        aksi={<Tombol bg="#2550f5" className="px-2.5 py-1.5">Coba gratis</Tombol>}
      />
      <div className="px-4 pt-3 text-center">
        <span className="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[8.5px] font-medium text-[#2550f5]">Baru: laporan otomatis tiap Senin</span>
        <p className="mt-2.5 text-[27px] leading-[1.02] font-semibold tracking-[-0.05em] sm:text-[30px]">
          Stok aman,
          <br />
          penjualan jelas.
        </p>
        <p className="mt-2 text-[9.5px] text-[#5b6685]">Satu dashboard untuk toko, gudang, dan cabang.</p>
        <div className="mt-3 flex justify-center gap-1.5">
          <Tombol bg="#2550f5">Coba gratis 14 hari</Tombol>
          <Tombol bg="#f1f3f9" fg="#0d1530">Lihat demo</Tombol>
        </div>
      </div>
      <div className="relative mx-3 mt-4 h-[170px] overflow-hidden rounded-[14px] bg-[#2550f5] p-3 sm:h-[196px]">
        <div className="rounded-[10px] bg-white p-3 shadow-[0_14px_30px_-12px_rgba(0,0,0,.4)]">
          <div className="flex items-start justify-between">
            <span>
              <span className="block text-[8.5px] text-[#5b6685]">Penjualan minggu ini</span>
              <span className="text-[17px] font-semibold tabular-nums">Rp48,2 jt</span>
            </span>
            <span className="rounded-md bg-[#e5fbf3] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#0b8f62]">+12%</span>
          </div>
          <div className="mt-2 flex h-12 items-end gap-1.5">
            {batang.map((t, k) => (
              <span key={k} className="flex-1 rounded-t-[3px]" style={{ height: `${t}%`, background: k === 6 ? "#2550f5" : "#dbe3ff" }} />
            ))}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            ["Stok menipis", "4 produk"],
            ["Pesanan baru", "18"],
          ].map(([l, n]) => (
            <div key={l} className="rounded-[10px] bg-white/12 px-2.5 py-2 text-white">
              <span className="block text-[8.5px] opacity-75">{l}</span>
              <span className="text-[12px] font-semibold">{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
