import { navLinks, WA_KONSULTASI, WA_NUMBER } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { CopyButton } from "./CopyButton";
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

const waDisplay = `+${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)}-${WA_NUMBER.slice(5, 9)}-${WA_NUMBER.slice(9)}`;

/** Baris tenang berisi jenis layanan, tepat di bawah hero. */
export function Ticker() {
  return (
    <div className="border-y border-garis bg-white py-5" aria-hidden="true">
      <Marquee
        repeat={2}
        className="p-0 [--duration:40s] [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {ticker.map((t) => (
          <span key={t} className="flex items-center gap-12 text-sm font-semibold tracking-wide text-tinta-2/80 uppercase">
            {t}
            <span className="size-1 rounded-full bg-langit" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function Cta() {
  return (
    <section className="px-4 pb-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-kobalt px-6 py-20 text-center text-white md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgb(63_167_219/0.6),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.03em]">
            Mulai dari satu pesan.
          </h2>
          <p className="mt-4 text-lg text-langit-muda">Konsultasi gratis, dibalas di hari yang sama.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="xl" variant="light">
              <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer">
                <WaIcon />
                Chat WhatsApp
              </a>
            </Button>
            <CopyButton text={waDisplay} label="Salin nomor" toastTitle="Nomor WhatsApp disalin" variant="lightSoft" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo />
        <nav aria-label="Tautan footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-tinta-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-kobalt">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-garis pt-6 text-sm text-tinta-2 md:flex-row md:justify-between">
        <p>© 2026 Webkuni · Bandung, Indonesia</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <a href={WA_KONSULTASI} target="_blank" rel="noopener noreferrer" className="hover:text-kobalt">
            WhatsApp {waDisplay}
          </a>
          <a href="mailto:halo@webkuni.id" className="hover:text-kobalt">
            halo@webkuni.id
          </a>
        </p>
      </div>
    </footer>
  );
}
