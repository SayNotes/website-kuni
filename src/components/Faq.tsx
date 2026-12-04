"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { biayaPerpanjangan, faq as faqDasar, WA_KONSULTASI } from "@/lib/data";

const faq = biayaPerpanjangan
  ? [
      ...faqDasar,
      {
        q: "Berapa biaya tahun berikutnya?",
        a: `Mulai tahun kedua, perpanjangan domain dan hosting ${biayaPerpanjangan}.`,
      },
    ]
  : faqDasar;
import { WaIcon } from "./WaIcon";
import { LogoWK } from "./Logo";
import { Reveal } from "./Reveal";

type Pesan = { dari: "anda" | "webkuni"; teks: string; id: number };

export function Faq() {
  const [pesan, setPesan] = useState<Pesan[]>([
    { dari: "anda", teks: faq[0].q, id: 0 },
    { dari: "webkuni", teks: faq[0].a, id: 1 },
  ]);
  const [ditanya, setDitanya] = useState<number[]>([0]);
  const [mengetik, setMengetik] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [pesan, mengetik]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function tanya(i: number) {
    if (mengetik || ditanya.includes(i)) return;
    setDitanya((d) => [...d, i]);
    setPesan((p) => [...p, { dari: "anda", teks: faq[i].q, id: p.length }]);
    setMengetik(true);
    timer.current = setTimeout(() => {
      setMengetik(false);
      setPesan((p) => [...p, { dari: "webkuni", teks: faq[i].a, id: p.length }]);
    }, 900);
  }

  const sisa = faq.map((f, i) => ({ ...f, i })).filter((f) => !ditanya.includes(f.i));

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Pertanyaan jujur,
          <br className="hidden sm:block" /> jawaban jelas.
        </h2>
        <p className="sub-bagian">Pilih pertanyaan di bawah, atau tanya langsung lewat WhatsApp.</p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-2xl overflow-hidden rounded-[20px] bg-permukaan shadow-jendela">
        <div className="flex items-center gap-3 border-b border-garis px-5 py-4">
          <span className="grid size-10 place-items-center rounded-full bg-permukaan shadow-kartu">
            <LogoWK className="h-4 w-auto" />
          </span>
          <span>
            <span className="block text-[15px] font-medium">Tim Webkuni</span>
            <span className="flex items-center gap-1.5 text-[13px] text-redup">
              <span className="size-1.5 rounded-full bg-hijau" /> Konsultasi gratis
            </span>
          </span>
        </div>

        <div ref={scroller} className="h-[320px] space-y-3 overflow-y-auto bg-kanvas px-4 py-5 sm:px-6" aria-live="polite">
          <AnimatePresence initial={false}>
            {pesan.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className={`flex ${m.dari === "anda" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
                    m.dari === "anda"
                      ? "rounded-br-md bg-biru text-white"
                      : "rounded-bl-md bg-permukaan text-tinta shadow-kartu"
                  }`}
                >
                  {m.teks}
                </p>
              </motion.div>
            ))}
            {mengetik && (
              <motion.div
                key="mengetik"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex"
              >
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-permukaan px-4 py-3.5 shadow-kartu" aria-label="Sedang mengetik">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-redup"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-garis p-4">
          {sisa.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {sisa.map((f) => (
                <button
                  key={f.i}
                  type="button"
                  onClick={() => tanya(f.i)}
                  disabled={mengetik}
                  className="rounded-full border border-garis bg-permukaan px-3.5 py-2 text-left text-[14px] transition-colors hover:border-biru hover:text-biru disabled:opacity-50"
                >
                  {f.q}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-[14px] text-redup">Masih ada yang ingin ditanyakan? Kami jawab langsung di WhatsApp.</p>
          )}
          <a
            href={WA_KONSULTASI}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-[10px] bg-kanvas py-2.5 text-[14px] font-medium transition-colors hover:bg-biru-muda"
          >
            <WaIcon className="size-4 text-wa" />
            Tanya langsung via WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
