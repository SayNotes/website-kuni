import type { ReactNode } from "react";
import { Pemandangan } from "./Pemandangan";
import { Reveal } from "./Reveal";

export function Fitur() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 md:py-36">
      <Reveal>
        <h2 className="judul-bagian">
          Website yang ikut
          <br className="hidden sm:block" /> bekerja untuk usaha Anda.
        </h2>
        <p className="sub-bagian">
          Bukan sekadar tampil. Setiap website kami buat supaya mudah ditemukan, enak dibuka di HP, dan
          gampang Anda urus sendiri.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-4 md:grid-cols-6">
        <Kartu
          className="md:col-span-3"
          judul="Siap ditemukan di Google"
          desk="SEO dasar, Google Maps, dan judul halaman yang rapi sudah termasuk dari paket Company Profile."
          gambar={
            <Bingkai varian="siang">
              <Jendela className="mx-auto mt-10 max-w-[360px] p-4">
                <div className="flex items-center gap-2 rounded-full border border-garis px-3 py-1.5 text-[12px] text-redup">
                  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.5" fill="none" />
                    <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  toko kue bandung
                </div>
                <div className="mt-4 space-y-0.5">
                  <p className="text-[11px] text-redup">tokokuemama.com</p>
                  <p className="text-[15px] text-[#1a0dab]">Toko Kue Mama — Kue Ulang Tahun di Solo</p>
                  <p className="text-[12px] leading-snug text-redup">Pesan kue ulang tahun dan hampers, diantar hari ini…</p>
                </div>
                <div className="mt-3 space-y-1.5 opacity-50">
                  <div className="h-1.5 w-1/3 rounded-full bg-garis" />
                  <div className="h-2 w-3/4 rounded-full bg-garis" />
                </div>
              </Jendela>
            </Bingkai>
          }
        />
        <Kartu
          className="md:col-span-3"
          judul="Rapi di HP, tablet, dan laptop"
          desk="Tata letak menyesuaikan layar pengunjung, jadi tombol pesan selalu mudah dijangkau."
          gambar={
            <Bingkai varian="senja">
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-4 px-6">
                <Jendela className="mb-[-12px] h-44 w-[300px] p-3">
                  <div className="h-2 w-20 rounded-full bg-tinta/80" />
                  <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-3">
                    <div className="space-y-1.5">
                      <div className="h-3 w-full rounded-full bg-tinta/80" />
                      <div className="h-3 w-2/3 rounded-full bg-tinta/80" />
                      <div className="mt-2 h-5 w-20 rounded-md bg-biru" />
                    </div>
                    <div className="h-20 rounded-lg bg-awan" />
                  </div>
                </Jendela>
                <div className="mb-[-12px] h-48 w-24 rounded-[18px] bg-tinta p-1.5 shadow-jendela">
                  <div className="h-full rounded-[13px] bg-white p-2">
                    <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-garis" />
                    <div className="h-14 rounded-md bg-awan" />
                    <div className="mt-2 h-1.5 w-full rounded-full bg-tinta/70" />
                    <div className="mt-1 h-1.5 w-2/3 rounded-full bg-garis" />
                    <div className="mt-3 h-4 rounded bg-biru" />
                  </div>
                </div>
              </div>
            </Bingkai>
          }
        />
        <Kartu
          className="md:col-span-2"
          judul="Cepat dibuka"
          desk="Gambar dikompres dan halaman dibuat ringan supaya pengunjung tidak menunggu."
          gambar={
            <Datar>
              <div className="w-full max-w-[200px] space-y-3">
                {[
                  ["Halaman", 92],
                  ["Gambar", 78],
                  ["Font", 100],
                ].map(([l, v]) => (
                  <div key={l as string}>
                    <div className="mb-1 flex justify-between text-[11px] text-redup">
                      <span>{l}</span>
                      <span className="font-mono text-hijau">siap</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white">
                      <div className="h-full rounded-full bg-hijau" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Datar>
          }
        />
        <Kartu
          className="md:col-span-2"
          judul="Ubah sendiri tanpa coding"
          desk="Dashboard untuk mengganti teks, foto, dan produk. Ada di paket Company Profile ke atas."
          gambar={
            <Datar>
              <Jendela className="w-full max-w-[220px] p-3 text-[11px]">
                <p className="text-redup">Judul halaman</p>
                <div className="mt-1 rounded-md border border-biru px-2 py-1.5 ring-2 ring-biru/15">
                  Kue ulang tahun, diantar hari ini<span className="ml-px inline-block h-3 w-px translate-y-0.5 bg-tinta" />
                </div>
                <div className="mt-2.5 flex justify-end">
                  <span className="rounded-md bg-biru px-2.5 py-1 font-medium text-white">Simpan</span>
                </div>
              </Jendela>
            </Datar>
          }
        />
        <Kartu
          className="md:col-span-2"
          judul="Pesanan langsung ke WhatsApp"
          desk="Pelanggan pilih produk, lalu pesanannya masuk ke WhatsApp Anda lengkap dengan daftar barang dan total."
          gambar={
            <Datar>
              <div className="w-full max-w-[220px] space-y-2">
                <div className="ml-auto w-fit max-w-[90%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[11px] leading-snug shadow-kartu">
                  <p>Halo, saya mau pesan:</p>
                  <p>• Brownies × 2</p>
                  <p className="font-semibold">Total Rp90.000</p>
                </div>
                <div className="w-fit max-w-[90%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[11px] leading-snug shadow-kartu">
                  Siap, kami kirim hari ini ya!
                </div>
              </div>
            </Datar>
          }
        />
      </div>
    </section>
  );
}

function Kartu({ className, judul, desk, gambar }: { className: string; judul: string; desk: string; gambar: ReactNode }) {
  return (
    <Reveal className={`kartu flex flex-col p-2 ${className}`}>
      {gambar}
      <div className="p-4 pt-5">
        <h3 className="text-xl font-medium tracking-[-0.02em]">{judul}</h3>
        <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-redup">{desk}</p>
      </div>
    </Reveal>
  );
}

function Bingkai({ varian, children }: { varian: "siang" | "senja"; children: ReactNode }) {
  return (
    <div className="terang relative h-64 overflow-hidden rounded-[14px] sm:h-72">
      <Pemandangan varian={varian} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function Datar({ children }: { children: ReactNode }) {
  return (
    <div className="terang grid h-48 place-items-center rounded-[14px] bg-gradient-to-b from-awan to-[#eef3f9] px-5">{children}</div>
  );
}

function Jendela({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`relative rounded-xl bg-white shadow-jendela ${className}`}>{children}</div>;
}
