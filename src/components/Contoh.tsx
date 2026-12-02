import { SectionTitle } from "./SectionTitle";

type Mini = {
  jenis: string;
  desk: string;
  bg: string;
  ink: string;
  accent: string;
  layout: "toko" | "profil" | "undangan" | "landing" | "menu" | "kursus";
};

const contoh: Mini[] = [
  { jenis: "Toko online", desk: "Katalog, keranjang, pembayaran", bg: "#fbf3e8", ink: "#6b3e26", accent: "#e8a33d", layout: "toko" },
  { jenis: "Company profile", desk: "Profil usaha yang meyakinkan", bg: "#eef5f6", ink: "#0f4c5c", accent: "#f2994a", layout: "profil" },
  { jenis: "Undangan digital", desk: "RSVP dan peta lokasi", bg: "#fbf1f1", ink: "#8a4a5c", accent: "#9bb59a", layout: "undangan" },
  { jenis: "Landing page", desk: "Satu halaman, satu tujuan", bg: "#12304f", ink: "#f5f9fc", accent: "#f59e3b", layout: "landing" },
  { jenis: "Menu digital", desk: "Pesan langsung dari meja", bg: "#f2f7ec", ink: "#2f5d2a", accent: "#e4572e", layout: "menu" },
  { jenis: "Kursus online", desk: "Video materi dan kuis", bg: "#f1efff", ink: "#3d2fa8", accent: "#12a57b", layout: "kursus" },
];

export function Contoh() {
  return (
    <section id="contoh" className="bg-kertas-2/60 py-24 md:py-32">
      <SectionTitle eyebrow="Contoh" desc="Warna, huruf, dan gaya disesuaikan dengan brand Anda." className="px-5">
        Seperti ini hasilnya.
      </SectionTitle>

      {/* Daftar untuk pembaca layar; marquee di bawahnya hanya visual */}
      <ul className="sr-only">
        {contoh.map((c) => (
          <li key={c.jenis}>
            {c.jenis}: {c.desk}
          </li>
        ))}
      </ul>

      {/* Mobile: geser horizontal (snap). Desktop: grid 3 kolom. Hanya visual. */}
      <div
        aria-hidden="true"
        className="mx-auto mt-14 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
      >
        {contoh.map((c) => (
          <div key={c.jenis} className="w-[78%] shrink-0 snap-center sm:w-[45%] md:w-auto">
            <div className="rounded-[28px] bg-white p-2 ring-1 ring-garis transition-transform duration-300 hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] p-4 md:aspect-square" style={{ background: c.bg }}>
                <MiniLayout c={c} />
              </div>
              <div className="px-3 pt-3 pb-2">
                <p className="font-display font-semibold text-tinta">{c.jenis}</p>
                <p className="text-sm text-tinta-2">{c.desk}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Bar({ w, c, h = 6, o = 1 }: { w: string; c: string; h?: number; o?: number }) {
  return <span className="block rounded-full" style={{ width: w, height: h, background: c, opacity: o }} />;
}

function MiniLayout({ c }: { c: Mini }) {
  const top = (
    <div className="mb-4 flex items-center justify-between">
      <Bar w="34%" c={c.ink} h={8} />
      <span className="flex gap-1.5">
        <Bar w="18px" c={c.ink} o={0.3} />
        <Bar w="18px" c={c.ink} o={0.3} />
        <Bar w="18px" c={c.ink} o={0.3} />
      </span>
    </div>
  );

  switch (c.layout) {
    case "toko":
      return (
        <>
          {top}
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="rounded-xl bg-white/70 p-2">
                <div className="mb-2 aspect-square rounded-lg" style={{ background: k % 3 === 0 ? c.accent : c.ink, opacity: k % 3 === 0 ? 1 : 0.18 }} />
                <Bar w="70%" c={c.ink} h={5} />
                <div className="mt-1.5"><Bar w="40%" c={c.accent} h={5} /></div>
              </div>
            ))}
          </div>
          <div className="absolute right-4 bottom-4 left-4 rounded-xl py-2.5 text-center text-xs font-bold text-white" style={{ background: c.ink }}>
            Checkout (3 item)
          </div>
        </>
      );
    case "profil":
      return (
        <>
          {top}
          <div className="mb-4 aspect-[16/9] rounded-xl" style={{ background: c.ink }}>
            <div className="space-y-1.5 p-3 pt-6">
              <Bar w="70%" c="#fff" h={8} />
              <Bar w="45%" c="#fff" h={5} o={0.6} />
              <div className="pt-1"><Bar w="30%" c={c.accent} h={10} /></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((k) => (
              <div key={k} className="space-y-1.5 rounded-lg bg-white p-2">
                <span className="block size-5 rounded-md" style={{ background: c.accent, opacity: 0.8 }} />
                <Bar w="80%" c={c.ink} h={4} />
                <Bar w="60%" c={c.ink} h={4} o={0.4} />
              </div>
            ))}
          </div>
        </>
      );
    case "undangan":
      return (
        <div className="flex h-full flex-col items-center justify-center text-center" style={{ color: c.ink, fontFamily: "Georgia, serif" }}>
          <span className="mb-3 block h-px w-16" style={{ background: c.accent }} />
          <p className="text-xs italic opacity-70">The wedding of</p>
          <p className="my-2 text-3xl">Rani &amp; Dimas</p>
          <p className="text-xs">12 Desember 2026</p>
          <span className="mt-3 block h-px w-16" style={{ background: c.accent }} />
          <span className="mt-6 rounded-full px-4 py-2 text-xs font-bold text-white" style={{ background: c.ink }}>
            Konfirmasi hadir
          </span>
        </div>
      );
    case "landing":
      return (
        <>
          {top}
          <div className="mt-6 space-y-2">
            <Bar w="90%" c={c.ink} h={14} />
            <Bar w="65%" c={c.ink} h={14} />
            <div className="pt-2"><Bar w="80%" c={c.ink} h={5} o={0.5} /></div>
            <Bar w="55%" c={c.ink} h={5} o={0.5} />
          </div>
          <div className="mt-5 inline-block rounded-lg px-4 py-2 text-xs font-bold" style={{ background: c.accent, color: c.bg }}>
            Daftar sekarang
          </div>
          <div className="absolute -right-6 -bottom-6 size-36 rounded-full" style={{ background: c.accent, opacity: 0.25 }} />
        </>
      );
    case "menu":
      return (
        <>
          {top}
          {["Nasi goreng", "Mie ayam", "Es teh", "Pisang bakar"].map((m, k) => (
            <div key={m} className="mb-2 flex items-center gap-2 rounded-xl bg-white p-2">
              <span className="size-9 shrink-0 rounded-lg" style={{ background: k === 0 ? c.accent : c.ink, opacity: k === 0 ? 1 : 0.2 }} />
              <span className="flex-1 text-xs font-semibold" style={{ color: c.ink }}>{m}</span>
              <span className="grid size-5 place-items-center rounded-full text-xs font-bold text-white" style={{ background: c.accent }}>+</span>
            </div>
          ))}
          <p className="absolute bottom-4 left-4 text-xs font-semibold" style={{ color: c.ink }}>Meja 07</p>
        </>
      );
    case "kursus":
      return (
        <>
          {top}
          <div className="relative mb-3 grid aspect-video place-items-center rounded-xl" style={{ background: c.ink }}>
            <span className="grid size-10 place-items-center rounded-full bg-white">
              <svg width="14" height="14" viewBox="0 0 10 10"><path d="M3 2l5 3-5 3z" fill={c.ink} /></svg>
            </span>
            <span className="absolute right-3 bottom-2 left-3 h-1 rounded-full bg-white/30">
              <span className="block h-full w-2/5 rounded-full" style={{ background: c.accent }} />
            </span>
          </div>
          {[1, 2, 3].map((k) => (
            <div key={k} className="mb-1.5 flex items-center gap-2">
              <span className="size-4 rounded-full" style={{ background: k === 1 ? c.accent : c.ink, opacity: k === 1 ? 1 : 0.2 }} />
              <Bar w={`${70 - k * 10}%`} c={c.ink} h={5} o={0.6} />
            </div>
          ))}
        </>
      );
  }
}
