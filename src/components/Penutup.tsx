import { navLinks, WA_KONSULTASI, WA_NUMBER } from "@/lib/data";
import { WaIcon } from "./Hero";
import { Logo } from "./Logo";

const ticker = [
  "Landing Page",
  "Company Profile",
  "Toko Online",
  "Undangan Digital",
  "Aplikasi Android",
  "Setup Hosting",
  "Menu Digital",
  "Website Sekolah",
];

export function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y border-garis bg-white py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 [animation-duration:30s]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg font-semibold text-tinta-2">
            {t}
            <svg width="12" height="12" viewBox="0 0 12 12">
              <rect x="2" y="2" width="8" height="8" rx="2" fill="#f7b32b" transform="rotate(45 6 6)" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Cta() {
  return (
    <section className="px-4 pb-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-kobalt px-6 py-16 text-white md:px-14 md:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 right-40 size-64 rounded-full bg-kunyit/90" />
        <div className="relative max-w-2xl">
          <h2
            className="font-display text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[0.98] font-extrabold tracking-[-0.03em]"
            style={{ fontVariationSettings: '"wdth" 88' }}
          >
            Siap punya website sendiri?
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/80">
            Kirim satu pesan. Kami balas dengan rekomendasi paket dan estimasi waktu, gratis.
          </p>
          <a
            href={WA_KONSULTASI}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 font-semibold text-tinta transition-transform hover:-translate-y-0.5"
          >
            <WaIcon />
            Chat WhatsApp sekarang
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const waDisplay = `+${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)}-${WA_NUMBER.slice(5, 9)}-${WA_NUMBER.slice(9)}`;
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-tinta-2">
            Jasa pembuatan website, toko online, dan aplikasi dengan harga terjangkau.
          </p>
        </div>
        <nav aria-label="Tautan footer">
          <p className="font-semibold">Jelajahi</p>
          <ul className="mt-3 space-y-2 text-sm text-tinta-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-kobalt">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-semibold">Kontak</p>
          <ul className="mt-3 space-y-2 text-sm text-tinta-2">
            <li>
              <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer" className="hover:text-kobalt">
                WhatsApp {waDisplay}
              </a>
            </li>
            <li>
              <a href="mailto:halo@webkuni.id" className="hover:text-kobalt">
                halo@webkuni.id
              </a>
            </li>
            <li>Bandung, Indonesia</li>
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t border-garis pt-6 text-sm text-tinta-2">
        © 2026 Webkuni. Semua hak dilindungi.
      </p>
    </footer>
  );
}
