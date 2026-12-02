"use client";

import { motion, useReducedMotion } from "motion/react";
import { WA_KONSULTASI } from "@/lib/data";
import { BuildingBrowser } from "./BuildingBrowser";

const ease = [0.22, 1, 0.36, 1] as const;

const words = ["Website", "untuk", "usaha", "Anda,", "dirakit", "dalam", "hitungan", "hari."];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="blueprint relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-kertas" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <h1
            className="font-display text-[clamp(2.6rem,6.2vw,4.9rem)] leading-[0.98] font-extrabold tracking-[-0.022em] text-tinta"
            style={{ fontVariationSettings: '"wdth" 92' }}
          >
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08 + i * 0.06, ease }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-tinta-2">
              Landing page, company profile, sampai toko online dengan pembayaran otomatis.
              Cepat dibuka, rapi di semua layar, dan siap ditemukan di Google. Mulai Rp149rb.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WA_KONSULTASI}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-kobalt px-6 py-4 font-semibold text-white shadow-[0_10px_30px_-10px_rgb(47_69_255/0.7)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <WaIcon />
                Konsultasi via WhatsApp
              </a>
              <a
                href="#harga"
                className="inline-flex items-center rounded-2xl border-2 border-tinta px-6 py-4 font-semibold text-tinta transition-colors hover:bg-tinta hover:text-kertas"
              >
                Lihat paket harga
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-tinta-2">
              {["SSL gratis", "Revisi termasuk", "Bayar DP 50%"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="10" r="10" fill="#12a57b" opacity=".15" />
                    <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#12a57b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <BuildingBrowser />
      </div>

      <dl className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-y-6 px-5 md:mt-20 md:grid-cols-4">
        {[
          ["15", "jenis website tersedia"],
          ["Rp149rb", "harga mulai dari"],
          ["3–5 hari", "pengerjaan landing page"],
          ["DP 50%", "sisanya setelah Anda setuju"],
        ].map(([v, l]) => (
          <div key={l} className="border-l-2 border-garis pl-4">
            <dt className="text-sm text-tinta-2">{l}</dt>
            <dd className="font-display text-2xl font-bold md:text-3xl">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function WaIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
