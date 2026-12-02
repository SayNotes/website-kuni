export const WA_NUMBER = "6281234567890";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_KONSULTASI = waLink(
  "Halo Webkuni, saya ingin konsultasi pembuatan website",
);

export const navLinks = [
  { href: "#produk", label: "Produk" },
  { href: "#contoh", label: "Contoh" },
  { href: "#harga", label: "Harga" },
  { href: "#layanan", label: "Layanan" },
  { href: "#faq", label: "FAQ" },
];

export type Kategori = "Bisnis" | "Toko" | "Edukasi" | "Acara & Sosial" | "Sistem";

export const kategori: ("Semua" | Kategori)[] = [
  "Semua",
  "Bisnis",
  "Toko",
  "Edukasi",
  "Acara & Sosial",
  "Sistem",
];

export const produk: {
  nama: string;
  desk: string;
  harga: string;
  kategori: Kategori;
}[] = [
  { nama: "Landing Page", desk: "Satu halaman untuk promo, jasa, atau iklan.", harga: "Rp149rb", kategori: "Bisnis" },
  { nama: "Company Profile", desk: "Profil usaha lengkap dengan layanan, tim, dan kontak.", harga: "Rp349rb", kategori: "Bisnis" },
  { nama: "Portofolio & Personal", desk: "Tampilkan karya dan CV untuk freelancer atau kreator.", harga: "Rp199rb", kategori: "Bisnis" },
  { nama: "Blog & Berita", desk: "Website artikel dengan kategori, pencarian, dan SEO.", harga: "Rp399rb", kategori: "Bisnis" },
  { nama: "Booking & Reservasi", desk: "Jadwal online untuk salon, klinik, barber, atau studio.", harga: "Rp599rb", kategori: "Bisnis" },
  { nama: "Toko Online", desk: "Katalog produk, keranjang, dan checkout.", harga: "Rp799rb", kategori: "Toko" },
  { nama: "Restoran & Menu Digital", desk: "Menu berfoto, pesan antar, dan QR meja.", harga: "Rp349rb", kategori: "Toko" },
  { nama: "Properti & Katalog", desk: "Daftar rumah atau kendaraan dengan filter dan peta.", harga: "Rp699rb", kategori: "Toko" },
  { nama: "Sekolah & Pesantren", desk: "Profil, berita, PPDB, dan galeri kegiatan.", harga: "Rp899rb", kategori: "Edukasi" },
  { nama: "Kursus Online (LMS)", desk: "Video materi, kuis, dan sertifikat untuk murid.", harga: "Rp1,49jt", kategori: "Edukasi" },
  { nama: "Undangan Digital", desk: "Undangan pernikahan atau acara dengan RSVP.", harga: "Rp79rb", kategori: "Acara & Sosial" },
  { nama: "Event & Tiket", desk: "Halaman acara dengan pendaftaran dan tiket online.", harga: "Rp799rb", kategori: "Acara & Sosial" },
  { nama: "Donasi & Yayasan", desk: "Galeri program, laporan, dan tombol donasi.", harga: "Rp499rb", kategori: "Acara & Sosial" },
  { nama: "Aplikasi Kasir (POS)", desk: "Catat penjualan dan stok dari browser.", harga: "Rp1,25jt", kategori: "Sistem" },
  { nama: "Sistem Custom & Dashboard", desk: "Aplikasi khusus sesuai alur kerja bisnis Anda.", harga: "Rp2,5jt", kategori: "Sistem" },
];

export type Paket = {
  nama: string;
  desk: string;
  harga: string;
  /** harga dalam rupiah, untuk animasi angka (NumberFlow) */
  hargaAngka: number;
  fitur: string[];
  laris?: boolean;
};

export const paket: Record<"Website" | "Toko Online", Paket[]> = {
  Website: [
    {
      nama: "Landing Page",
      desk: "Satu halaman untuk promo, jasa, atau personal branding.",
      harga: "Rp149rb",
      hargaAngka: 149000,
      fitur: ["1 halaman penuh", "Desain responsif", "Tombol WhatsApp & form kontak", "SSL gratis", "1x revisi"],
    },
    {
      nama: "Company Profile",
      desk: "Website resmi untuk UMKM, kantor, atau komunitas.",
      harga: "Rp349rb",
      hargaAngka: 349000,
      laris: true,
      fitur: ["Sampai 5 halaman", "Domain .my.id 1 tahun", "Hosting 1 tahun", "SEO dasar & Google Maps", "Dashboard edit konten", "3x revisi"],
    },
    {
      nama: "Company Plus",
      desk: "Untuk bisnis yang rutin menulis artikel dan ingin tampil lebih kuat.",
      harga: "Rp599rb",
      hargaAngka: 599000,
      fitur: ["Sampai 10 halaman", "Blog & artikel", "Galeri & portofolio", "Domain .com 1 tahun", "Email bisnis", "5x revisi"],
    },
  ],
  "Toko Online": [
    {
      nama: "Toko Online Basic",
      desk: "Mulai jualan online, pesanan masuk lewat WhatsApp.",
      harga: "Rp799rb",
      hargaAngka: 799000,
      fitur: ["Sampai 50 produk", "Keranjang & checkout WhatsApp", "Kategori & pencarian", "Dashboard kelola produk", "Domain & hosting 1 tahun", "3x revisi"],
    },
    {
      nama: "Toko Online Pro",
      desk: "Toko lengkap dengan pembayaran otomatis dan cek ongkir.",
      harga: "Rp1,49jt",
      hargaAngka: 1490000,
      laris: true,
      fitur: ["Produk tanpa batas", "QRIS, VA & e-wallet otomatis", "Cek ongkir semua kurir", "Manajemen stok & pesanan", "Voucher & diskon", "Notifikasi pesanan WhatsApp", "Domain .com & hosting 1 tahun"],
    },
    {
      nama: "Toko Online Premium",
      desk: "Untuk brand yang tumbuh: laporan, member, dan iklan.",
      harga: "Rp2,49jt",
      hargaAngka: 2490000,
      fitur: ["Semua fitur Toko Online Pro", "Akun pelanggan & riwayat order", "Laporan & grafik penjualan", "Varian produk (ukuran, warna)", "Pixel iklan & Google Analytics", "Pelatihan 1 jam", "Maintenance gratis 3 bulan"],
    },
  ],
};

export const layananMini = [
  { nama: "Setup domain & hosting", desk: "Sambungkan domain, pasang SSL, upload website.", harga: "Rp49rb" },
  { nama: "Undangan digital", desk: "Pernikahan atau acara dengan RSVP dan peta.", harga: "Rp79rb" },
  { nama: "Perbaikan bug", desk: "Tampilan rusak, form error, atau website lambat.", harga: "Rp39rb" },
  { nama: "Migrasi website", desk: "Pindah hosting dengan downtime sesingkat mungkin.", harga: "Rp99rb" },
  { nama: "Maintenance bulanan", desk: "Backup, update konten, dan pemantauan keamanan.", harga: "Rp25rb/bln" },
  { nama: "Aplikasi Android", desk: "Aplikasi katalog atau WebView siap Play Store.", harga: "Rp499rb" },
];

export const langkah = [
  { judul: "Konsultasi", desk: "Ceritakan kebutuhan Anda lewat WhatsApp. Gratis, tanpa kewajiban." },
  { judul: "DP 50%", desk: "Setelah paket dan fitur disepakati, pengerjaan langsung dimulai." },
  { judul: "Review", desk: "Anda cek hasilnya di link preview dan minta revisi." },
  { judul: "Online", desk: "Pelunasan, lalu website kami luncurkan di domain Anda." },
];

export const faq = [
  {
    q: "Berapa lama pengerjaannya?",
    a: "Landing page 3–5 hari kerja, company profile 5–10 hari kerja, dan toko online 1–3 minggu, tergantung fitur.",
  },
  {
    q: "Apakah sudah termasuk domain dan hosting?",
    a: "Paket Company Profile ke atas dan semua paket Toko Online sudah termasuk domain dan hosting 1 tahun. Landing Page bisa ditambah layanan Setup domain & hosting.",
  },
  {
    q: "Apakah bisa terima pembayaran otomatis?",
    a: "Bisa, di paket Toko Online Pro dan Premium. Kami hubungkan toko Anda dengan payment gateway untuk QRIS, virtual account, dan e-wallet.",
  },
  {
    q: "Bisa diubah sendiri tanpa coding?",
    a: "Bisa. Paket Company Profile ke atas dan semua paket toko punya dashboard untuk mengganti teks, gambar, dan produk.",
  },
  {
    q: "Bagaimana pembayarannya?",
    a: "DP 50% di awal dan pelunasan 50% setelah website selesai serta Anda setujui.",
  },
];
