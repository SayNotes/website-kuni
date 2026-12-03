export const WA_NUMBER = "6281234567890";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_KONSULTASI = waLink(
  "Halo Webkuni, saya ingin konsultasi pembuatan website",
);

export const navLinks = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#produk", label: "Produk" },
  { href: "#harga", label: "Harga" },
  { href: "#contoh", label: "Contoh" },
  { href: "#faq", label: "FAQ" },
];

export type Kategori = "Bisnis" | "Toko" | "Edukasi" | "Acara & Sosial" | "Sistem";

export const kategori: ("Semua" | Kategori)[] = ["Semua", "Bisnis", "Toko", "Edukasi", "Acara & Sosial"];

type Produk = { nama: string; desk: string; harga: string; kategori: Kategori };

/** Jenis website yang ditawarkan saat ini. */
export const produk: Produk[] = [
  { nama: "Landing Page", desk: "Satu halaman untuk promo, jasa, atau iklan.", harga: "Rp199rb", kategori: "Bisnis" },
  { nama: "Company Profile", desk: "Profil usaha lengkap dengan layanan, tim, dan kontak.", harga: "Rp799rb", kategori: "Bisnis" },
  { nama: "Portofolio & Personal", desk: "Tampilkan karya dan CV untuk freelancer atau kreator.", harga: "Rp299rb", kategori: "Bisnis" },
  { nama: "Blog & Berita", desk: "Website artikel dengan kategori, pencarian, dan SEO.", harga: "Rp999rb", kategori: "Bisnis" },
  { nama: "Toko Online", desk: "Katalog produk dan keranjang, pesanan masuk ke WhatsApp.", harga: "Rp1,5jt", kategori: "Toko" },
  { nama: "Restoran & Menu Digital", desk: "Menu berfoto dan QR meja, pesanan masuk ke WhatsApp.", harga: "Rp499rb", kategori: "Toko" },
  { nama: "Properti & Katalog", desk: "Daftar rumah atau kendaraan dengan filter, tanya langsung via WhatsApp.", harga: "Rp999rb", kategori: "Toko" },
  { nama: "Sekolah & Pesantren", desk: "Profil, berita, info PPDB, dan galeri kegiatan.", harga: "Rp1,5jt", kategori: "Edukasi" },
  { nama: "Undangan Digital", desk: "Undangan pernikahan atau acara dengan RSVP.", harga: "Rp99rb", kategori: "Acara & Sosial" },
  { nama: "Donasi & Yayasan", desk: "Galeri program, laporan kegiatan, dan info rekening donasi.", harga: "Rp799rb", kategori: "Acara & Sosial" },
];

/**
 * Belum ditawarkan dulu (butuh sistem yang lebih rumit). Pindahkan ke `produk`
 * bila sudah siap, lalu tambahkan "Sistem" lagi ke `kategori`.
 */
export const produkNanti: Produk[] = [
  { nama: "Booking & Reservasi", desk: "Jadwal online untuk salon, klinik, barber, atau studio.", harga: "Rp2jt", kategori: "Bisnis" },
  { nama: "Event & Tiket", desk: "Halaman acara dengan pendaftaran dan tiket online.", harga: "Rp2,5jt", kategori: "Acara & Sosial" },
  { nama: "Kursus Online (LMS)", desk: "Video materi, kuis, dan sertifikat untuk murid.", harga: "Rp5jt", kategori: "Edukasi" },
  { nama: "Aplikasi Kasir (POS)", desk: "Catat penjualan dan stok dari browser.", harga: "Rp5jt", kategori: "Sistem" },
  { nama: "Sistem Custom & Dashboard", desk: "Aplikasi khusus sesuai alur kerja bisnis Anda.", harga: "sesuai kebutuhan", kategori: "Sistem" },
];

export type Paket = {
  nama: string;
  desk: string;
  harga: string;
  /** harga dalam rupiah, untuk animasi angka (NumberFlow) */
  hargaAngka: number;
  fitur: string[];
  laris?: boolean;
  /** pilihan tambahan yang bisa dicentang di kartu harga */
  tambahan?: { label: string; hargaAngka: number; fitur: string; pesan: string };
};

export const paket: Paket[] = [
  {
    nama: "Landing Page",
    desk: "Satu halaman untuk promo, jasa, atau personal branding. Langsung online dan siap dibagikan.",
    harga: "Rp199rb",
    hargaAngka: 199000,
    fitur: ["1 halaman penuh", "Desain responsif", "Tombol WhatsApp & form kontak", "Domain & hosting 1 tahun", "SSL gratis", "1x revisi", "Garansi perbaikan bug 1 bulan"],
  },
  {
    nama: "Company Profile",
    desk: "Website resmi untuk UMKM, kantor, atau komunitas.",
    harga: "Rp799rb",
    hargaAngka: 799000,
    laris: true,
    fitur: ["Sampai 5 halaman", "Domain 1 tahun", "Hosting 1 tahun", "SEO dasar & Google Maps", "Dashboard edit konten", "3x revisi", "Garansi perbaikan bug 1 bulan"],
  },
  {
    nama: "Company Plus",
    desk: "Untuk usaha yang rutin menulis artikel dan ingin tampil lebih kuat.",
    harga: "Rp1,5jt",
    hargaAngka: 1500000,
    fitur: ["Sampai 10 halaman", "Blog & artikel", "Galeri & portofolio", "Domain & hosting 1 tahun", "Email bisnis", "5x revisi", "Garansi perbaikan bug 1 bulan"],
  },
  {
    nama: "Toko Online",
    desk: "Pesanan langsung masuk ke WhatsApp Anda. Tanpa biaya bulanan dan tanpa batas pesanan.",
    harga: "Rp1,5jt",
    hargaAngka: 1500000,
    fitur: ["Sampai 100 produk", "Keranjang & pesan via WhatsApp", "Tanpa batas jumlah pesanan", "Kategori & pencarian", "Dashboard kelola produk", "Domain & hosting 1 tahun", "3x revisi", "Garansi perbaikan bug 1 bulan"],
  },
];

export const layananMini = [
  { nama: "Setup domain & hosting", desk: "Sambungkan domain, pasang SSL, upload website.", harga: "Rp75rb" },
  { nama: "Undangan digital", desk: "Pernikahan atau acara dengan RSVP dan peta.", harga: "Rp99rb" },
  { nama: "Perbaikan bug", desk: "Tampilan rusak, form error, atau website lambat.", harga: "mulai Rp50rb" },
  { nama: "Migrasi website", desk: "Pindah hosting dengan downtime sesingkat mungkin.", harga: "Rp99rb" },
  { nama: "Maintenance bulanan", desk: "Backup, update konten, dan pemantauan keamanan.", harga: "Rp100rb/bln" },
  { nama: "Google Maps & Profil Bisnis", desk: "Usaha muncul di Google Maps lengkap dengan jam buka dan foto.", harga: "Rp99rb" },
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
    a: "Landing page 3–5 hari kerja, company profile 5–10 hari kerja, dan toko online 1–2 minggu, tergantung jumlah produk.",
  },
  {
    q: "Apakah sudah termasuk domain dan hosting?",
    a: "Paket Company Profile, Company Plus, dan Toko Online sudah termasuk domain dan hosting 1 tahun. Landing Page bisa ditambah layanan Setup domain & hosting. Mulai tahun kedua, perpanjangan domain dan hosting dibayar langsung oleh Anda.",
  },
  {
    q: "Bagaimana pelanggan memesan di toko online?",
    a: "Pelanggan memilih produk dan mengisi keranjang, lalu pesanannya terkirim ke WhatsApp Anda lengkap dengan daftar barang dan totalnya. Pembayaran lewat rekening atau QRIS milik Anda sendiri.",
  },
  {
    q: "Bisa diubah sendiri tanpa coding?",
    a: "Bisa. Paket Company Profile, Company Plus, dan Toko Online punya dashboard untuk mengganti teks, gambar, dan produk.",
  },
  {
    q: "Apakah website jadi milik saya?",
    a: "Ya. Domain didaftarkan atas nama Anda, dan semua akses (dashboard, hosting, domain) kami serahkan setelah lunas. Tidak ada biaya bulanan ke Webkuni; yang tersisa hanya perpanjangan domain dan hosting per tahun ke penyedianya.",
  },
  {
    q: "Kalau ada error setelah website online?",
    a: "Ada garansi perbaikan bug gratis selama 1 bulan sejak website online. Setelah itu, perbaikan bisa lewat layanan Perbaikan bug atau Maintenance bulanan.",
  },
  {
    q: "Bagaimana pembayarannya?",
    a: "DP 50% di awal dan pelunasan 50% setelah website selesai serta Anda setujui.",
  },
];

/* ------------------------------------------------------------------
 * ISI BAGIAN DI BAWAH INI DENGAN DATA ASLI.
 * Bagian Portofolio, Testimoni, dan Tentang hanya tampil di website
 * kalau datanya sudah diisi. Saat `npm run dev`, bagian yang masih
 * kosong muncul sebagai kotak putus-putus sebagai pengingat.
 * ------------------------------------------------------------------ */

/** Biaya perpanjangan domain + hosting per tahun, mis. "Rp250rb–Rp450rb per tahun". */
export const biayaPerpanjangan: string | null =
  "mulai puluhan ribu per tahun untuk Landing Page, dan sekitar Rp400–800rb per tahun untuk paket dengan dashboard (domain + hosting), tergantung penyedia. Dibayar langsung ke penyedianya, bukan ke Webkuni";

export type Portofolio = {
  nama: string; // nama usaha klien
  jenis: string; // mis. "Toko Online"
  gambar: string; // screenshot di folder public, mis. "/portofolio/kopi-senja.webp"
  url?: string; // link website klien
};
/* Contoh:
  { nama: "Kopi Senja", jenis: "Toko Online", gambar: "/portofolio/kopi-senja.webp", url: "https://kopisenja.id" },
*/
export const portofolio: Portofolio[] = [];

export type Testimoni = {
  nama: string;
  usaha: string;
  kutipan: string;
  foto?: string; // mis. "/testimoni/budi.webp"
};
/* Hanya testimoni asli dari klien, dengan izin mereka. Contoh bentuknya:
  { nama: "Nama Klien", usaha: "Nama Usaha", kutipan: "Kalimat dari klien.", foto: "/testimoni/klien.webp" },
*/
export const testimoni: Testimoni[] = [];

export type Pemilik = {
  nama: string;
  peran: string; // mis. "Pendiri Webkuni"
  cerita: string; // 2–3 kalimat tentang Anda
  foto: string; // mis. "/pemilik.webp"
  instagram?: string; // link profil
};
export const pemilik: Pemilik | null = null;
