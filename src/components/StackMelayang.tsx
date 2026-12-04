"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  siFigma,
  siFlutter,
  siLaravel,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  siWordpress,
  type IkonStack,
} from "@/lib/ikon-stack";

type Posisi = {
  ikon: IkonStack;
  /** posisi dalam persen terhadap area hero */
  x: number;
  y: number;
  /** seberapa jauh ikut bergerak mengikuti kursor (efek kedalaman) */
  dalam: number;
  miring: number;
  /** kelas visibilitas per ukuran layar */
  tampil: string;
  kecil?: boolean;
};

const ikon: Posisi[] = [
  // kiri
  { ikon: siReact, x: 9, y: 10, dalam: 1.2, miring: -8, tampil: "flex" },
  { ikon: siLaravel, x: 2, y: 40, dalam: 0.7, miring: 6, tampil: "hidden md:flex" },
  { ikon: siTailwindcss, x: 13, y: 64, dalam: 1, miring: -4, tampil: "hidden lg:flex" },
  { ikon: siWordpress, x: 4, y: 88, dalam: 0.6, miring: 8, tampil: "hidden lg:flex", kecil: true },
  { ikon: siFigma, x: 21, y: 34, dalam: 0.5, miring: 10, tampil: "hidden xl:flex", kecil: true },
  // kanan
  { ikon: siNextdotjs, x: 89, y: 8, dalam: 1.1, miring: 7, tampil: "flex" },
  { ikon: siVuedotjs, x: 97, y: 38, dalam: 0.8, miring: -6, tampil: "hidden md:flex" },
  { ikon: siNodedotjs, x: 86, y: 62, dalam: 1, miring: 5, tampil: "hidden lg:flex" },
  { ikon: siTypescript, x: 95, y: 86, dalam: 0.6, miring: -8, tampil: "hidden lg:flex", kecil: true },
  { ikon: siFlutter, x: 78, y: 32, dalam: 0.5, miring: -10, tampil: "hidden xl:flex", kecil: true },
];

/** Ikon teknologi yang melayang di sekitar teks hero dan sedikit mengikuti kursor. */
export function StackMelayang() {
  const reduce = useReducedMotion();
  const wadah = useRef<HTMLDivElement>(null);
  const terlihat = useInView(wadah);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reduce || !terlihat) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce, terlihat]);

  return (
    <div ref={wadah} className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
      {ikon.map((p, i) => (
        <Ikon key={p.ikon.slug} p={p} i={i} sx={sx} sy={sy} reduce={!!reduce || !terlihat} />
      ))}
    </div>
  );
}

function Ikon({
  p,
  i,
  sx,
  sy,
  reduce,
}: {
  p: Posisi;
  i: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduce: boolean;
}) {
  const x = useTransform(sx, (v) => v * -36 * p.dalam);
  const y = useTransform(sy, (v) => v * -28 * p.dalam);
  const warna = p.ikon.hex === "000000" ? "#0f1f33" : `#${p.ikon.hex}`;
  const ukuran = p.kecil ? "size-11 rounded-[12px] md:size-12" : "size-12 rounded-[14px] md:size-14 md:rounded-[16px]";

  return (
    <motion.div
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${p.tampil}`}
      style={{ left: `${p.x}%`, top: `${p.y}%`, x, y }}
      initial={reduce ? false : { opacity: 0, scale: 0.6, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ delay: 0.45 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className={`terang pointer-events-auto grid place-items-center bg-white shadow-[0_0_0_0.5px_rgb(16_24_40/0.12),0_10px_24px_-12px_rgb(16_24_40/0.35)] ${ukuran}`}
        style={{ rotate: p.miring }}
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 4.5 + (i % 4) * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
        whileHover={{ scale: 1.12, rotate: 0 }}
        title={p.ikon.title}
      >
        <svg viewBox="0 0 24 24" className={p.kecil ? "size-5 md:size-[22px]" : "size-6 md:size-7"} fill={warna}>
          <path d={p.ikon.path} />
        </svg>
      </motion.span>
    </motion.div>
  );
}

export const namaStack = ikon.map((p) => p.ikon.title).join(", ");
