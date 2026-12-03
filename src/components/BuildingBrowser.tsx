"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { TombolJeda } from "./TombolJeda";

type Phase = "struktur" | "desain" | "online";
const phases: Phase[] = ["struktur", "desain", "online"];
const phaseLabel: Record<Phase, string> = {
  struktur: "Struktur",
  desain: "Desain",
  online: "Online",
};
const durations: Record<Phase, number> = { struktur: 1300, desain: 1900, online: 2900 };

type Skin = {
  url: string;
  brand: string;
  title: string;
  sub: string;
  cta: string;
  primary: string;
  bg: string;
  accent: string;
  soft: string;
  serif?: boolean;
  cards: { name: string; meta: string }[];
  toast: { title: string; sub: string };
};

const skins: Skin[] = [
  {
    url: "tokokopisenja.com",
    brand: "Kopi Senja",
    title: "Kopi sangrai segar, diantar hari ini.",
    sub: "Biji pilihan dari petani Nusantara.",
    cta: "Pesan sekarang",
    primary: "#6b3e26",
    bg: "#fbf3e8",
    accent: "#e8a33d",
    soft: "#f0dcc4",
    cards: [
      { name: "Gayo", meta: "Rp85rb" },
      { name: "Toraja", meta: "Rp92rb" },
      { name: "Kintamani", meta: "Rp88rb" },
    ],
    toast: { title: "Pesanan baru masuk", sub: "Rp350.000 lewat QRIS" },
  },
  {
    url: "ranidandimas.id",
    brand: "R & D",
    title: "Rani & Dimas",
    sub: "Sabtu, 12 Desember 2026",
    cta: "Konfirmasi hadir",
    primary: "#8a4a5c",
    bg: "#fbf1f1",
    accent: "#9bb59a",
    soft: "#f1dada",
    serif: true,
    cards: [
      { name: "Akad", meta: "08.00 WIB" },
      { name: "Resepsi", meta: "11.00 WIB" },
      { name: "Galeri", meta: "24 foto" },
    ],
    toast: { title: "RSVP baru", sub: "Budi dan 1 tamu akan hadir" },
  },
  {
    url: "majubersama.co.id",
    brand: "Maju Bersama",
    title: "Kontraktor bangunan sejak 2009.",
    sub: "Rumah, ruko, dan renovasi di Bandung.",
    cta: "Minta penawaran",
    primary: "#0f4c5c",
    bg: "#eef5f6",
    accent: "#f2994a",
    soft: "#d3e6ea",
    cards: [
      { name: "Rumah", meta: "120+ proyek" },
      { name: "Ruko", meta: "40+ proyek" },
      { name: "Renovasi", meta: "Survei gratis" },
    ],
    toast: { title: "Pesan baru dari form", sub: "Permintaan penawaran renovasi" },
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function BuildingBrowser() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [skinIdx, setSkinIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("struktur");
  const [jeda, setJeda] = useState(false);

  useEffect(() => {
    if (reduce || !inView || jeda) return;
    const t = setTimeout(() => {
      const next = phases.indexOf(phase) + 1;
      if (next < phases.length) {
        setPhase(phases[next]);
      } else {
        setPhase("struktur");
        setSkinIdx((i) => (i + 1) % skins.length);
      }
    }, durations[phase]);
    return () => clearTimeout(t);
  }, [phase, inView, reduce, jeda]);

  const current: Phase = reduce ? "online" : phase;
  const s = skins[skinIdx];
  const built = current !== "struktur";

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[880px]">
      {/* step indicator: shows which build stage the mock is in */}
      <div className="mb-5 flex items-center justify-center gap-1">
        {phases.map((p, i) => (
          <div key={p} className="flex items-center gap-1">
            <span className="relative rounded-full px-3 py-1.5 text-xs font-semibold" aria-hidden="true">
              {current === p && (
                <motion.span
                  layoutId="phase-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-kartu"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className={`relative transition-colors ${current === p ? "text-tinta" : "text-white/85"}`}>
                {phaseLabel[p]}
              </span>
            </span>
            {i < phases.length - 1 && <span className="h-px w-5 bg-white/50" aria-hidden="true" />}
          </div>
        ))}
        {!reduce && (
          <TombolJeda jeda={jeda} onToggle={() => setJeda((j) => !j)} label="animasi contoh website" className="ml-3" />
        )}
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="overflow-hidden rounded-t-[14px] bg-white shadow-jendela"
        role="img"
        aria-label={`Contoh website ${s.brand} yang sedang dirakit`}
      >
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-garis bg-kanvas px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs text-redup shadow-kartu">
            <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" fill={built ? "#1f9d6b" : "#9a98b8"} />
            </svg>
            <AnimatePresence mode="wait">
              <motion.span
                key={s.url}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                {s.url}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* page */}
        <motion.div
          className="space-y-5 p-4 sm:p-7"
          animate={{ backgroundColor: built ? s.bg : "#ffffff" }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: s.serif && built ? "Georgia, 'Times New Roman', serif" : undefined }}
        >
          {/* nav */}
          <div className="flex items-center justify-between gap-3">
            <Block phase={current} color={s.primary} i={0} className="h-6 w-24 rounded-md">
              <span className="px-2 text-[11px] font-bold leading-6 text-white">{s.brand}</span>
            </Block>
            <div className="flex gap-2">
              {[0, 1, 2].map((k) => (
                <Block key={k} phase={current} color={s.soft} i={1 + k} className="hidden h-3 w-10 rounded-full sm:block" />
              ))}
            </div>
          </div>

          {/* hero */}
          <div className="grid grid-cols-[1.25fr_1fr] gap-4">
            <div className="flex flex-col justify-center gap-2.5">
              <Text phase={current} i={3} className="text-[clamp(1rem,2.6vw,2rem)] leading-tight font-bold" color={s.primary} lines={2}>
                {s.title}
              </Text>
              <Text phase={current} i={4} className="text-[11px] sm:text-sm" color="#55536f" lines={1}>
                {s.sub}
              </Text>
              <div className="relative mt-1 w-fit">
                <Block phase={current} color={s.accent} i={5} className="h-8 w-32 rounded-lg">
                  <motion.span
                    className="block px-3 text-[11px] font-bold leading-8 whitespace-nowrap"
                    style={{ color: s.primary }}
                    animate={current === "online" ? { scale: [1, 0.92, 1] } : { scale: 1 }}
                    transition={{ delay: 1.05, duration: 0.3 }}
                  >
                    {s.cta}
                  </motion.span>
                </Block>
                <Cursor active={current === "online"} />
              </div>
            </div>
            <Block phase={current} color={s.soft} i={6} className="aspect-[4/3.4] rounded-xl">
              <HeroArt skin={s} />
            </Block>
          </div>

          {/* cards */}
          <div className="grid grid-cols-3 gap-3">
            {s.cards.map((c, k) => (
              <div key={k} className="space-y-1.5">
                <Block phase={current} color={k === 1 ? s.accent : s.soft} i={7 + k} className="aspect-square rounded-lg">
                  <span
                    className="absolute inset-[22%] rounded-full opacity-60"
                    style={{ background: k === 1 ? s.soft : s.bg }}
                  />
                </Block>
                <Text phase={current} i={8 + k} className="text-[11px] font-semibold" color={s.primary} lines={1}>
                  {c.name}
                </Text>
                <Text phase={current} i={9 + k} className="text-[10px]" color="#55536f" lines={1} short>
                  {c.meta}
                </Text>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* toast */}
      <AnimatePresence>
        {current === "online" && (
          <motion.div
            key={s.url}
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ delay: reduce ? 0 : 1.25, type: "spring", stiffness: 300, damping: 22 }}
            className="absolute right-2 bottom-6 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-jendela backdrop-blur sm:right-6"
            aria-hidden="true"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-hijau/15">
              <svg width="18" height="18" viewBox="0 0 20 20">
                <path d="M5 10.5l3 3L15 6.5" stroke="#1f9d6b" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-bold text-tinta">{s.toast.title}</span>
              <span className="block text-xs text-redup">{s.toast.sub}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** A layout block that starts as a dashed wireframe and gets "painted" in. */
function Block({
  phase,
  color,
  i,
  className = "",
  children,
}: {
  phase: Phase;
  color: string;
  i: number;
  className?: string;
  children?: ReactNode;
}) {
  const built = phase !== "struktur";
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + i * 0.05, duration: 0.4, ease }}
    >
      <motion.div
        className="absolute inset-0 rounded-[inherit] border-[1.5px] border-dashed border-biru/50 bg-biru/[0.04]"
        animate={{ opacity: built ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="absolute inset-0 rounded-[inherit]"
        style={{ transformOrigin: built ? "left" : "right" } as CSSProperties}
        animate={{ scaleX: built ? 1 : 0, backgroundColor: color }}
        transition={{
          scaleX: { delay: built ? i * 0.07 : 0, duration: 0.55, ease },
          backgroundColor: { duration: 0.01 },
        }}
      />
      <motion.div
        className="relative flex h-full items-center"
        animate={{ opacity: built ? 1 : 0 }}
        transition={{ delay: built ? 0.3 + i * 0.07 : 0, duration: 0.3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Text that is a dashed placeholder bar while in wireframe stage. */
function Text({
  phase,
  i,
  className,
  color,
  lines,
  short,
  children,
}: {
  phase: Phase;
  i: number;
  className: string;
  color: string;
  lines: number;
  short?: boolean;
  children: ReactNode;
}) {
  const built = phase !== "struktur";
  return (
    <div className="relative">
      <motion.div
        className="absolute inset-0 flex flex-col justify-center gap-1.5"
        animate={{ opacity: built ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        {Array.from({ length: lines }).map((_, k) => (
          <span
            key={k}
            className="block h-2.5 rounded-full border border-dashed border-biru/45"
            style={{ width: short ? "55%" : k === lines - 1 && lines > 1 ? "60%" : "90%" }}
          />
        ))}
      </motion.div>
      <motion.p
        className={className}
        style={{ color }}
        animate={{ opacity: built ? 1 : 0, y: built ? 0 : 6 }}
        transition={{ delay: built ? 0.15 + i * 0.07 : 0, duration: 0.35 }}
      >
        {children}
      </motion.p>
    </div>
  );
}

function Cursor({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 left-1/2 drop-shadow"
          initial={{ x: 110, y: 70, opacity: 0 }}
          animate={{ x: 6, y: 2, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease }}
          aria-hidden="true"
        >
          <path d="M4 2l16 9-7 2-3 7L4 2Z" fill="#1b2430" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

function HeroArt({ skin }: { skin: Skin }) {
  return (
    <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="84" cy="30" r="16" fill={skin.accent} opacity=".9" />
      <path d="M0 78 Q30 52 60 70 T120 62 V100 H0Z" fill={skin.primary} opacity=".85" />
      <path d="M0 88 Q40 70 80 84 T120 80 V100 H0Z" fill={skin.primary} />
      <rect x="18" y="22" width="34" height="34" rx="8" fill={skin.bg} opacity=".9" />
      <rect x="25" y="30" width="20" height="3" rx="1.5" fill={skin.primary} />
      <rect x="25" y="37" width="14" height="3" rx="1.5" fill={skin.primary} opacity=".5" />
      <rect x="25" y="44" width="17" height="3" rx="1.5" fill={skin.primary} opacity=".5" />
    </svg>
  );
}
