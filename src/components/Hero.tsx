"use client";

import { motion, useReducedMotion } from "motion/react";
import { WA_KONSULTASI } from "@/lib/data";
import { HeroDemo } from "./HeroDemo";
import { CatatanGrid, CatatanSekitar } from "./CatatanManfaat";
import { KataBerganti } from "./KataBerganti";
import { LogoTile } from "./Logo";
import { namaStack, StackMelayang } from "./StackMelayang";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const masuk = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16, filter: "blur(10px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section className="px-3 pt-32 md:pt-40">
      <div className="relative mx-auto max-w-6xl">
        <StackMelayang />
        <p className="sr-only">Teknologi yang kami pakai: {namaStack}.</p>
        <div className="relative mx-auto flex max-w-2xl flex-col items-center px-2 text-center">
          <motion.div {...masuk(0)}>
            <LogoTile />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="mt-8 text-[clamp(2.6rem,7vw,4.5rem)] leading-[1] font-medium tracking-[-0.05em] text-balance"
          >
            Website rapi untuk usaha Anda.
          </motion.h1>

          <motion.div {...masuk(0.12)} className="mt-5">
            <KataBerganti />
          </motion.div>

          <motion.p
            {...masuk(0.16)}
            className="mt-5 max-w-xl text-lg leading-relaxed text-redup text-pretty"
          >
            Ceritakan kebutuhan lewat{" "}
            <kbd className="mx-0.5 inline-flex -translate-y-px items-center gap-1 rounded-md border border-garis bg-white px-1.5 py-0.5 align-middle font-sans text-[13px] text-tinta shadow-[0_1px_0_rgb(16_24_40/0.08)]">
              <WaIcon className="size-3.5 text-wa" />
              WhatsApp
            </kbd>
            , kami rakit websitenya dalam hitungan hari. Landing page, company
            profile, sampai toko online.
          </motion.p>

          <motion.div
            {...masuk(0.24)}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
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
                mulai Rp149rb
              </span>
            </a>
          </motion.div>

          <motion.p {...masuk(0.3)} className="mt-5 text-sm text-redup">
            DP 50%, sisanya setelah Anda setuju. SSL gratis dan revisi termasuk.
          </motion.p>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
        >
          <HeroDemo />
        </motion.div>
        <CatatanSekitar />
      </div>
      <CatatanGrid />
    </section>
  );
}

export function WaIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
