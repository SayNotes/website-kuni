"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Menunda pemasangan anak-anaknya sampai tepat setelah frame pertama
 * selesai digambar. Dipakai untuk elemen dekoratif yang berat secara JS
 * (ikon melayang, demo interaktif) supaya tidak berebut thread utama
 * dengan teks utama Hero saat pemuatan pertama di HP yang lambat.
 */
export function TundaMount({ children }: { children: ReactNode }) {
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    let id2 = 0;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setSiap(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      if (id2) cancelAnimationFrame(id2);
    };
  }, []);

  if (!siap) return null;
  return <>{children}</>;
}
