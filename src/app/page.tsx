import { CaraKerja } from "@/components/CaraKerja";
import { Contoh } from "@/components/Contoh";
import { Faq } from "@/components/Faq";
import { Harga } from "@/components/Harga";
import { Hero } from "@/components/Hero";
import { LayananMini } from "@/components/LayananMini";
import { Navbar } from "@/components/Navbar";
import { Cta, Footer, Ticker } from "@/components/Penutup";
import { Produk } from "@/components/Produk";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Produk />
        <Contoh />
        <Harga />
        <LayananMini />
        <CaraKerja />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
