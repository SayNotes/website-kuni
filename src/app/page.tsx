import dynamic from "next/dynamic";
import { CommandMenuProvider } from "@/components/CommandMenu";
import { DataTerstruktur } from "@/components/DataTerstruktur";
import { WaMengambang } from "@/components/WaMengambang";
import { Fitur } from "@/components/Fitur";
import { Hero } from "@/components/Hero";
import { Langkah } from "@/components/Langkah";
import { Navbar } from "@/components/Navbar";

const SebelumSesudah = dynamic(() =>
  import("@/components/SebelumSesudah").then((m) => m.SebelumSesudah)
);
const Produk = dynamic(() => import("@/components/Produk").then((m) => m.Produk));
const Contoh = dynamic(() => import("@/components/Contoh").then((m) => m.Contoh));
const Harga = dynamic(() => import("@/components/Harga").then((m) => m.Harga));
const LayananMini = dynamic(() =>
  import("@/components/LayananMini").then((m) => m.LayananMini)
);
const Faq = dynamic(() => import("@/components/Faq").then((m) => m.Faq));
const Cta = dynamic(() => import("@/components/Penutup").then((m) => m.Cta));
const Footer = dynamic(() => import("@/components/Penutup").then((m) => m.Footer));

export default function Home() {
  return (
    <CommandMenuProvider>
      <a
        href="#konten"
        className="sr-only z-[60] rounded-lg bg-permukaan px-4 py-2 shadow-jendela focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Lewati ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <Langkah />
        <Fitur />
        <SebelumSesudah />
        <Produk />
        <Contoh />
        <Harga />
        <LayananMini />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <WaMengambang />
      <DataTerstruktur />
    </CommandMenuProvider>
  );
}
