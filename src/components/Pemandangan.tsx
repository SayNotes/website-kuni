/**
 * Painted-style landscape drawn in SVG, used as the backdrop behind window mockups.
 * Variants shift the time of day so sections don't repeat the same picture.
 */
type Varian = "pagi" | "siang" | "senja" | "malam";

const palet: Record<
  Varian,
  { langit: [string, string, string]; matahari: string; jauh: string; tengah: string; dekat: string; kabut: string }
> = {
  pagi: {
    langit: ["#a9c6e8", "#dcd7e6", "#f6dcc4"],
    matahari: "#fff1d6",
    jauh: "#8fa5c4",
    tengah: "#5f7ea6",
    dekat: "#3d5a80",
    kabut: "#f3e6dc",
  },
  siang: {
    langit: ["#8fbbe6", "#bcd6ef", "#e6f0f7"],
    matahari: "#ffffff",
    jauh: "#9db7d4",
    tengah: "#6c9a7a",
    dekat: "#3f6f55",
    kabut: "#eef4f8",
  },
  senja: {
    langit: ["#5d6fa3", "#c98aa0", "#f4b88a"],
    matahari: "#ffd9a8",
    jauh: "#8a7ea6",
    tengah: "#5b5a86",
    dekat: "#36385f",
    kabut: "#f1c7ad",
  },
  malam: {
    langit: ["#1d2b4a", "#2d4470", "#4f6a99"],
    matahari: "#e9eef8",
    jauh: "#3c5180",
    tengah: "#2a3b63",
    dekat: "#18243f",
    kabut: "#5c76a6",
  },
};

export function Pemandangan({ varian = "pagi", className = "" }: { varian?: Varian; className?: string }) {
  const p = palet[varian];
  const id = `pm-${varian}`;
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-langit`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.langit[0]} />
          <stop offset="0.55" stopColor={p.langit[1]} />
          <stop offset="1" stopColor={p.langit[2]} />
        </linearGradient>
        <radialGradient id={`${id}-sinar`} cx="0.62" cy="0.42" r="0.45">
          <stop offset="0" stopColor={p.matahari} stopOpacity="0.95" />
          <stop offset="0.25" stopColor={p.matahari} stopOpacity="0.35" />
          <stop offset="1" stopColor={p.matahari} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-kabut`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.kabut} stopOpacity="0" />
          <stop offset="1" stopColor={p.kabut} stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id={`${id}-awan`}>
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}-langit)`} />
      <rect width="1600" height="900" fill={`url(#${id}-sinar)`} />
      {varian === "malam" &&
        [
          [120, 90], [300, 160], [520, 70], [760, 130], [980, 60], [1180, 150], [1400, 90], [1520, 200], [640, 220], [240, 260],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.4} fill="#fff" opacity="0.8" />)}

      {/* clouds */}
      <g fill={`url(#${id}-awan)`} opacity={varian === "malam" ? 0.1 : 0.7}>
        <ellipse cx="260" cy="210" rx="170" ry="26" />
        <ellipse cx="360" cy="192" rx="110" ry="22" />
        <ellipse cx="1260" cy="160" rx="200" ry="24" />
        <ellipse cx="1150" cy="178" rx="120" ry="18" />
      </g>

      {/* far range */}
      <path
        d="M0 560 L120 500 L220 530 L360 430 L470 490 L610 400 L720 470 L860 380 L1000 470 L1120 420 L1260 490 L1400 430 L1600 520 L1600 900 L0 900Z"
        fill={p.jauh}
        opacity="0.8"
      />
      {/* main peak with snow cap */}
      <path
        d="M560 640 L760 430 L860 330 L930 390 L1010 340 L1180 520 L1360 640Z"
        fill={p.tengah}
      />
      <path d="M860 330 L815 380 L845 372 L870 395 L900 368 L930 390Z" fill="#ffffff" opacity="0.85" />
      <path d="M1010 340 L985 368 L1005 362 L1022 376 L1040 366Z" fill="#ffffff" opacity="0.7" />
      <rect y="480" width="1600" height="260" fill={`url(#${id}-kabut)`} />

      {/* near hills */}
      <path
        d="M0 700 C200 640 380 660 560 690 C760 720 900 650 1100 660 C1300 670 1450 700 1600 680 L1600 900 L0 900Z"
        fill={p.dekat}
        opacity="0.92"
      />
      <path
        d="M0 790 C240 740 460 770 700 790 C960 812 1180 760 1600 780 L1600 900 L0 900Z"
        fill={p.dekat}
      />
      {/* tree line */}
      <g fill={p.dekat}>
        {Array.from({ length: 26 }).map((_, i) => {
          const x = i * 64 + (i % 2) * 18;
          const h = 46 + ((i * 37) % 40);
          const base = 760 + ((i * 13) % 26);
          return <path key={i} d={`M${x} ${base} L${x + 14} ${base - h} L${x + 28} ${base}Z`} />;
        })}
      </g>
    </svg>
  );
}
