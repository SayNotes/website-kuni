"use client";

import { useEffect, useRef } from "react";

/**
 * Dua pita bergelombang landai yang saling menyilang, dengan teks yang berjalan
 * di sepanjang pita. Animasi hanya berjalan saat terlihat dan mati untuk
 * pengguna yang memilih "kurangi gerakan".
 */
const TEKS_DEPAN = "Website untuk UMKM  •  Toko online via WhatsApp  •  Undangan digital  •  Company profile  •  ".toUpperCase();
const TEKS_BELAKANG = "Dari Surakarta untuk seluruh Indonesia  •  Bayar per tahun, semua diurus kami  •  ".toUpperCase();

// lengkung landai: amplitudo kecil, satu bukit dan satu lembah di layar lebar
const JALUR_DEPAN = "M-240 118 C 120 56, 420 56, 720 108 S 1320 168, 1680 104";
const JALUR_BELAKANG = "M-240 84 C 140 150, 440 150, 720 96 S 1300 40, 1680 92";

const UKURAN = 19;
const KECEPATAN = 38; // px per detik

export function PitaFooter() {
  const svg = useRef<SVGSVGElement>(null);
  const jalurDepan = useRef<SVGPathElement>(null);
  const teksDepan = useRef<SVGTextPathElement>(null);
  const teksBelakang = useRef<SVGTextPathElement>(null);
  const ukurDepan = useRef<SVGTextElement>(null);
  const ukurBelakang = useRef<SVGTextElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el || !jalurDepan.current || !teksDepan.current || !teksBelakang.current) return;

    let satuanDepan = 1;
    let satuanBelakang = 1;
    let terlihat = false;
    let raf = 0;
    let t0 = 0;
    let geserDepan = 0;
    let geserBelakang = 0;
    const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isi = () => {
      const panjang = jalurDepan.current!.getTotalLength();
      satuanDepan = ukurDepan.current?.getComputedTextLength() || 600;
      satuanBelakang = ukurBelakang.current?.getComputedTextLength() || 500;
      teksDepan.current!.textContent = TEKS_DEPAN.repeat(Math.ceil(panjang / satuanDepan) + 2);
      teksBelakang.current!.textContent = TEKS_BELAKANG.repeat(Math.ceil(panjang / satuanBelakang) + 2);
    };

    const langkah = (t: number) => {
      const dt = t0 ? Math.min((t - t0) / 1000, 0.05) : 0;
      t0 = t;
      geserDepan = (geserDepan + KECEPATAN * dt) % satuanDepan;
      geserBelakang = (geserBelakang + KECEPATAN * 0.8 * dt) % satuanBelakang;
      // pita depan berjalan ke kiri, pita belakang ke kanan
      teksDepan.current!.setAttribute("startOffset", String(-geserDepan));
      teksBelakang.current!.setAttribute("startOffset", String(-satuanBelakang + geserBelakang));
      raf = requestAnimationFrame(langkah);
    };

    const mulai = () => {
      if (kurangiGerak || !terlihat || raf) return;
      t0 = 0;
      raf = requestAnimationFrame(langkah);
    };
    const berhenti = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    isi();
    teksBelakang.current.setAttribute("startOffset", String(-satuanBelakang));
    document.fonts?.ready.then(isi);

    const io = new IntersectionObserver(([e]) => {
      terlihat = e.isIntersecting;
      if (terlihat) mulai();
      else berhenti();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      berhenti();
    };
  }, []);

  const gayaTeks = {
    fontFamily: "KuniAnton, Impact, sans-serif",
    fontSize: UKURAN,
    letterSpacing: "0.06em",
  } as const;

  return (
    <div className="relative h-[200px] select-none" aria-hidden>
      <svg ref={svg} className="absolute inset-0 size-full" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path id="pita-depan" d={JALUR_DEPAN} />
          <path id="pita-belakang" d={JALUR_BELAKANG} />
        </defs>

        {/* alat ukur panjang satu putaran teks (tidak terlihat) */}
        <text ref={ukurDepan} style={gayaTeks} visibility="hidden" xmlSpace="preserve">
          {TEKS_DEPAN}
        </text>
        <text ref={ukurBelakang} style={gayaTeks} visibility="hidden" xmlSpace="preserve">
          {TEKS_BELAKANG}
        </text>

        {/* pita belakang */}
        <use href="#pita-belakang" fill="none" stroke="#d6e6f5" strokeWidth="42" />
        <text style={gayaTeks} fill="#2364aa" dominantBaseline="central" xmlSpace="preserve">
          <textPath ref={teksBelakang} href="#pita-belakang" xmlSpace="preserve">
            {TEKS_BELAKANG}
          </textPath>
        </text>

        {/* pita depan */}
        <use href="#pita-depan" fill="none" stroke="#0f1f33" strokeOpacity="0.12" strokeWidth="48" transform="translate(0 6)" />
        <path ref={jalurDepan} d={JALUR_DEPAN} fill="none" stroke="#2364aa" strokeWidth="46" />
        <text style={gayaTeks} fill="#fff" dominantBaseline="central" xmlSpace="preserve">
          <textPath ref={teksDepan} href="#pita-depan" xmlSpace="preserve">
            {TEKS_DEPAN}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
