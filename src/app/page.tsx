import { CommandMenuProvider } from "@/components/CommandMenu";
import { DataTerstruktur } from "@/components/DataTerstruktur";
import { WaMengambang } from "@/components/WaMengambang";
import { Contoh } from "@/components/Contoh";
import { Faq } from "@/components/Faq";
import { Fitur } from "@/components/Fitur";
import { Harga } from "@/components/Harga";
import { Hero } from "@/components/Hero";
import { Langkah } from "@/components/Langkah";
import { LayananMini } from "@/components/LayananMini";
import { Navbar } from "@/components/Navbar";
import { Cta, Footer } from "@/components/Penutup";
import { Produk } from "@/components/Produk";
import { SebelumSesudah } from "@/components/SebelumSesudah";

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
