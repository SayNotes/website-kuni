"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { waLink } from "@/lib/data";

const kebutuhan = [
  "Landing page",
  "Undangan digital",
  "Toko online",
  "Company profile",
  "Menu digital",
];
const terpanjang = kebutuhan.reduce((a, b) => (b.length > a.length ? b : a));

/** "Butuh apa? ___" dengan kata yang berganti; klik membuka WhatsApp untuk kebutuhan itu. */
export function KataBerganti() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [jeda, setJeda] = useState(false);

  useEffect(() => {
    if (reduce || jeda) return;
    const t = setInterval(() => setI((n) => (n + 1) % kebutuhan.length), 2200);
    return () => clearInterval(t);
  }, [reduce, jeda]);

  const kata = kebutuhan[i];

  return (
    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[clamp(1.25rem,2.6vw,1.75rem)] font-medium tracking-[-0.03em]">
      <span className="text-redup">Butuh apa?</span>
      <a
        href={waLink(`Halo Webkuni, saya butuh ${kata.toLowerCase()}`)}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setJeda(true)}
        onMouseLeave={() => setJeda(false)}
        onFocus={() => setJeda(true)}
        onBlur={() => setJeda(false)}
        className="relative inline-flex h-[1.7em] items-center overflow-hidden rounded-[12px] bg-white px-3.5 text-biru shadow-kartu transition-colors hover:bg-biru-muda"
        aria-label={`Konsultasi ${kata} via WhatsApp`}
      >
        {/* kata terpanjang (tak terlihat) menahan lebar kotak agar tidak bergeser */}
        <span className="invisible whitespace-nowrap" aria-hidden="true">
          {terpanjang}
          <span className="ml-0.5 inline-block w-[2px]" />
        </span>
        <span className="absolute inset-y-0 left-3.5 flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={kata}
              className="inline-flex whitespace-nowrap"
              initial={reduce ? false : "masuk"}
              animate="diam"
              exit={reduce ? undefined : "keluar"}
              variants={{
                diam: { transition: { staggerChildren: 0.025 } },
                keluar: { transition: { staggerChildren: 0.012 } },
              }}
            >
              {kata.split("").map((huruf, n) => (
                <motion.span
                  key={n}
                  className="inline-block"
                  variants={{
                    masuk: { opacity: 0, y: "70%", filter: "blur(6px)" },
                    diam: {
                      opacity: 1,
                      y: "0%",
                      filter: "blur(0px)",
                      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                    },
                    keluar: {
                      opacity: 0,
                      y: "-70%",
                      filter: "blur(6px)",
                      transition: { duration: 0.18 },
                    },
                  }}
                >
                  {huruf === " " ? " " : huruf}
                </motion.span>
              ))}
            </motion.span>
          </AnimatePresence>
          <motion.span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[0.95em] w-[2px] rounded-full bg-biru"
            animate={reduce ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </span>
      </a>
    </p>
  );
}
