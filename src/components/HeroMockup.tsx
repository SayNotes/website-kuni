/**
 * Mockup statis satu website contoh (toko kopi) di dalam bingkai browser.
 * Warnanya sengaja milik "klien" (hangat), supaya terlihat sebagai hasil kerja,
 * bukan bagian dari brand Webkuni. Hanya visual — disembunyikan dari pembaca layar.
 */
const produk = [
  { nama: "Gayo", harga: "Rp92rb", warna: "#c98a4b" },
  { nama: "Toraja", harga: "Rp88rb", warna: "#8f5a33" },
  { nama: "Kintamani", harga: "Rp85rb", warna: "#e0b07a" },
];

export function HeroMockup() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="overflow-hidden rounded-t-3xl border border-b-0 border-garis bg-white shadow-[0_-20px_80px_-30px_rgb(35_100_170/0.35)]">
        {/* bilah browser */}
        <div className="flex items-center gap-3 border-b border-garis px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-garis" />
            <span className="size-2.5 rounded-full bg-garis" />
            <span className="size-2.5 rounded-full bg-garis" />
          </span>
          <span className="mx-auto rounded-lg bg-kertas px-6 py-1 text-xs text-tinta-2 sm:px-16">kopisenja.id</span>
          <span className="w-10" />
        </div>

        {/* isi website contoh */}
        <div className="bg-[#fbf6ef] px-5 pt-5 pb-0 text-[#4a2c1a] sm:px-10 sm:pt-7">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold sm:text-base">Kopi Senja</span>
            <span className="hidden gap-6 text-xs opacity-70 sm:flex">
              <span>Menu</span>
              <span>Tentang</span>
              <span>Kontak</span>
            </span>
            <span className="rounded-full bg-[#4a2c1a] px-3 py-1.5 text-xs font-semibold text-[#fbf6ef]">Pesan</span>
          </div>

          <div className="grid items-center gap-6 py-7 sm:grid-cols-[1.1fr_1fr] sm:py-9">
            <div>
              <p className="font-display text-2xl leading-tight font-bold sm:text-4xl">
                Kopi sangrai segar,
                <br />
                diantar hari ini.
              </p>
              <p className="mt-3 text-xs opacity-70 sm:text-sm">Biji pilihan dari petani Nusantara.</p>
              <span className="mt-5 inline-flex rounded-full bg-[#c96f2d] px-4 py-2 text-xs font-semibold text-white">
                Lihat menu
              </span>
            </div>
            <div className="relative hidden aspect-[16/10] overflow-hidden rounded-2xl bg-[#e9d6bf] sm:block">
              <div className="absolute -right-8 -bottom-10 size-48 rounded-full bg-[#c98a4b]" />
              <div className="absolute top-8 left-8 size-24 rounded-full bg-[#fbf6ef]/70" />
              <div className="absolute bottom-6 left-8 h-3 w-28 rounded-full bg-[#4a2c1a]/30" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {produk.map((p) => (
              <div key={p.nama} className="rounded-t-2xl bg-white p-2.5 pb-4 sm:p-3 sm:pb-5">
                <div className="aspect-[16/9] rounded-xl" style={{ background: p.warna }} />
                <p className="mt-2.5 text-xs font-semibold sm:text-sm">{p.nama}</p>
                <p className="text-xs opacity-60">{p.harga}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* pudar ke latar halaman di bagian bawah */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-kertas" />
    </div>
  );
}
