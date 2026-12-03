import { navLinks, WA_KONSULTASI, WA_NUMBER } from "@/lib/data";
import { WaIcon } from "./Hero";
import { Logo } from "./Logo";
import { Pemandangan } from "./Pemandangan";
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
          <div key={v} className="relative h-40 overflow-hidden rounded-[20px] shadow-kartu sm:h-56">
            <Pemandangan varian={v} />
            <div className="absolute inset-x-4 bottom-0 rounded-t-lg bg-white/90 p-2.5 shadow-jendela backdrop-blur sm:inset-x-8 sm:p-3">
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
  const waDisplay = `+${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)}-${WA_NUMBER.slice(5, 9)}-${WA_NUMBER.slice(9)}`;
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-16 pb-10">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-redup">
            Jasa pembuatan website, toko online, dan aplikasi untuk UMKM di seluruh Indonesia.
          </p>
        </div>
        <nav aria-label="Tautan footer">
          <h2 className="text-[15px] font-medium">Jelajahi</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-redup">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-tinta">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-[15px] font-medium">Kontak</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-redup">
            <li>
              <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-tinta">
                WhatsApp {waDisplay}
              </a>
            </li>
            <li>
              <a href="mailto:halo@webkuni.id" className="transition-colors hover:text-tinta">
                halo@webkuni.id
              </a>
            </li>
            <li>Bandung, Indonesia</li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-col justify-between gap-3 border-t border-garis pt-6 text-sm text-redup sm:flex-row">
        <p>© 2026 Webkuni. Semua hak dilindungi.</p>
        <p>Dibuat dengan Next.js</p>
      </div>
    </footer>
  );
}
