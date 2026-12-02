"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faq, WA_KONSULTASI } from "@/lib/data";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2
          className="font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] md:text-5xl"
          style={{ fontVariationSettings: '"wdth" 90' }}
        >
          Pertanyaan yang sering muncul.
        </h2>
        <p className="mt-4 text-tinta-2">Belum ada jawabannya? Tanya langsung, gratis.</p>
        <a
          href={WA_KONSULTASI}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-2xl border-2 border-tinta px-5 py-3 font-semibold transition-colors hover:bg-tinta hover:text-kertas"
        >
          Tanya via WhatsApp
        </a>
      </div>

      <div className="border-t border-garis">
        {faq.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-garis">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold md:text-xl"
                >
                  {f.q}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen ? "bg-kobalt text-white" : "bg-kertas-2 text-tinta"
                    }`}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14">
                      <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-6 leading-relaxed text-tinta-2">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
