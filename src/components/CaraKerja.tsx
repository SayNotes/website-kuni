"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { langkah } from "@/lib/data";

export function CaraKerja() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2
        className="max-w-xl font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] md:text-5xl"
        style={{ fontVariationSettings: '"wdth" 90' }}
      >
        Dari chat pertama sampai online.
      </h2>

      <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        {/* progress line, horizontal on desktop and vertical on mobile */}
        <span className="absolute top-5 right-0 left-5 hidden h-0.5 bg-garis md:block" />
        <motion.span
          className="absolute top-5 right-0 left-5 hidden h-0.5 origin-left bg-kobalt md:block"
          style={{ scaleX: progress }}
        />
        <span className="absolute top-5 bottom-0 left-5 w-0.5 bg-garis md:hidden" />
        <motion.span
          className="absolute top-5 bottom-0 left-5 w-0.5 origin-top bg-kobalt md:hidden"
          style={{ scaleY: progress }}
        />

        {langkah.map((l, i) => (
          <li key={l.judul} className="relative pl-16 md:pl-0">
            <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border-2 border-kobalt bg-kertas font-display font-bold text-kobalt md:relative">
              {i + 1}
            </span>
            <h3 className="font-display text-xl font-bold md:mt-6">{l.judul}</h3>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-tinta-2">{l.desk}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
