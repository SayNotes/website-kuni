import type { CSSProperties } from "react";
import { paket, WA_KONSULTASI } from "@/lib/data";
import { HeroDemo } from "./HeroDemo";
import { CatatanGrid, CatatanSekitar } from "./CatatanManfaat";
import { KataBerganti } from "./KataBerganti";
import { LogoTile } from "./Logo";
import { namaStack } from "@/lib/ikon-stack";
import { StackMelayang } from "./StackMelayang";
import { TundaMount } from "./TundaMount";
import { WaIcon } from "./WaIcon";

/* Animasi masuk memakai CSS (lihat .hero-masuk di globals.css), bukan JavaScript,
   supaya teks utama langsung tampil tanpa menunggu skrip selesai dimuat. */
const tunda = (detik: number) => ({ "--tunda": `${detik}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="px-3 pt-32 md:pt-40">
      <div className="relative mx-auto max-w-6xl">
        <TundaMount>
          <StackMelayang />
        </TundaMount>
        <p className="sr-only">Teknologi yang kami pakai: {namaStack}.</p>
        <div className="relative mx-auto flex max-w-2xl flex-col items-center px-2 text-center">
          <div className="hero-masuk">
            <LogoTile />
          </div>

          <h1 className="hero-naik mt-8 text-[clamp(2.6rem,7vw,4.5rem)] leading-[1] font-medium tracking-[-0.05em] text-balance">
            Website rapi untuk usaha Anda.
          </h1>

          <div className="hero-masuk mt-5" style={tunda(0.12)}>
            <KataBerganti />
          </div>

          <p
            className="hero-masuk mt-5 max-w-xl text-lg leading-relaxed text-redup text-pretty"
            style={tunda(0.16)}
          >
            Ceritakan kebutuhan lewat{" "}
            <kbd className="mx-0.5 inline-flex -translate-y-px items-center gap-1 rounded-md border border-garis bg-permukaan px-1.5 py-0.5 align-middle font-sans text-[13px] text-tinta shadow-[0_1px_0_rgb(16_24_40/0.08)]">
              <WaIcon className="size-3.5 text-wa" />
              WhatsApp
            </kbd>
            , kami rakit websitenya dalam hitungan hari. Landing page, company
            profile, sampai toko online.
          </p>

          <div className="hero-masuk mt-9 flex flex-wrap justify-center gap-3" style={tunda(0.24)}>
            <a
              href={WA_KONSULTASI}
              target="_blank"
              rel="noopener noreferrer"
              className="tombol-utama"
            >
              <WaIcon className="size-[18px]" />
              Konsultasi gratis
            </a>
            <a href="#harga" className="tombol-kedua pr-1.5">
              Lihat paket
              <span className="ml-2 border-l border-garis pl-3 pr-2 text-redup">
                mulai {paket[0].harga}
              </span>
            </a>
          </div>

          <p className="hero-masuk mt-5 text-sm text-redup" style={tunda(0.3)}>
            DP 50%, sisanya setelah Anda setuju. SSL gratis dan revisi termasuk.
          </p>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl">
        <div className="hero-muncul">
          <HeroDemo />
        </div>
        <CatatanSekitar />
      </div>
      <CatatanGrid />
    </section>
  );
}
