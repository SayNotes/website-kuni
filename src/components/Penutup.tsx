import { ALAMAT, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, navLinks, WA_KONSULTASI } from "@/lib/data";
import { WaIcon } from "./WaIcon";
import { Logo } from "./Logo";
import { Pemandangan } from "./Pemandangan";
import { PitaFooter } from "./PitaFooter";
import { Reveal } from "./Reveal";

export function Cta() {
  return (
    <section className="px-3 pt-12 pb-6 md:pt-24">
      <Reveal className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-medium tracking-[-0.045em] text-balance">
          Kirim satu pesan.
        </h2>
        <p className="mt-2 font-tangan text-[clamp(2rem,4.5vw,3rem)] leading-none text-biru">
          website Anda mulai dirakit
        </p>
        <p className="mx-auto mt-6 max-w-md text-lg text-redup">
          Kami balas dengan rekomendasi paket dan estimasi waktu, gratis.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer" className="tombol-utama">
            <WaIcon className="size-[18px]" />
            Chat WhatsApp sekarang
          </a>
          <a href="#harga" className="tombol-kedua">
            Lihat paket harga
          </a>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-16 grid max-w-6xl grid-cols-3 gap-3" delay={0.1}>
        {(["pagi", "senja", "malam"] as const).map((v, i) => (
          <div key={v} className="terang relative h-40 overflow-hidden rounded-[20px] shadow-kartu sm:h-56">
            <Pemandangan varian={v} />
            <div className="absolute inset-x-4 bottom-0 rounded-t-lg bg-white/95 p-2.5 shadow-jendela sm:inset-x-8 sm:p-3">
              <div className="flex gap-1">
                <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                <span className="size-1.5 rounded-full bg-[#febc2e]" />
                <span className="size-1.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="mt-2 h-1.5 w-1/2 rounded-full bg-tinta/70" />
              <div className={`mt-1.5 h-1.5 rounded-full bg-garis ${i === 1 ? "w-2/3" : "w-1/3"}`} />
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function Footer() {
  const kontak = [
    { label: "WhatsApp", href: WA_KONSULTASI, ikon: <WaIcon className="size-[18px]" /> },
    { label: "Email", href: `mailto:${EMAIL}`, ikon: <IkonEmail /> },
    { label: `Instagram ${INSTAGRAM_HANDLE}`, href: INSTAGRAM_URL, ikon: <IkonInstagram /> },
  ];

  return (
    <footer className="mt-8 overflow-hidden">
      <PitaFooter />

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_0.8fr_1fr_1.1fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-redup">
              Jasa pembuatan website, toko online, dan undangan digital untuk UMKM.
            </p>
            <p className="mt-5 flex items-start gap-2 text-[15px] text-tinta">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-biru" aria-hidden>
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>
                {ALAMAT.kota}, {ALAMAT.provinsi}
                <span className="block text-redup">Melayani klien di seluruh Indonesia</span>
              </span>
            </p>
          </div>

          <KolomTautan judul="Jelajahi" tautan={navLinks} />
          <KolomTautan judul="Layanan" tautan={layananFooter} />

          <div className="col-span-2 md:col-span-1">
            <h2 className="text-[15px] font-medium">Hubungi kami</h2>
            <ul className="mt-4 flex gap-2.5">
              {kontak.map((k) => (
                <li key={k.label}>
                  <a
                    href={k.href}
                    target={k.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={k.label}
                    title={k.label}
                    className="grid size-11 place-items-center rounded-full bg-permukaan text-tinta shadow-kartu transition-colors hover:bg-biru hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-biru"
                  >
                    {k.ikon}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-[15px] text-tinta transition-colors hover:text-biru"
            >
              <span className="text-redup">Instagram </span>
              {INSTAGRAM_HANDLE}
            </a>
            <br />
            <a
              href={WA_KONSULTASI}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-biru"
            >
              Konsultasi gratis
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden className="transition-transform group-hover:translate-x-0.5">
                <path d="M3 8h9m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="mt-1.5 text-[14px] text-redup">Rekomendasi paket dan estimasi waktu, tanpa kewajiban.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-garis pt-6 text-sm text-redup sm:flex-row">
          <p>© 2026 Webkuni. Semua hak dilindungi.</p>
          <p>Dibuat di {ALAMAT.kota} dengan Next.js</p>
        </div>
      </div>
    </footer>
  );
}

const layananFooter = [
  { href: "#harga", label: "Landing page" },
  { href: "#harga", label: "Company profile" },
  { href: "#harga", label: "Toko online" },
  { href: "#produk", label: "Undangan digital" },
  { href: "#layanan", label: "Perbaikan & maintenance" },
];

function KolomTautan({ judul, tautan }: { judul: string; tautan: { href: string; label: string }[] }) {
  return (
    <nav aria-label={judul}>
      <h2 className="text-[15px] font-medium">{judul}</h2>
      <ul className="mt-4 space-y-2.5 text-[15px] text-redup">
        {tautan.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="group relative inline-flex items-center transition-colors hover:text-tinta">
              <span className="absolute -left-3 size-1 rounded-full bg-biru opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
              <span className="transition-transform group-hover:translate-x-0.5">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function IkonEmail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function IkonInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}


