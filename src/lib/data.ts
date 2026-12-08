export const WA_NUMBER = "6281234567890";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_KONSULTASI = waLink(
  "Halo Webkuni, saya ingin konsultasi pembuatan website",
);

/** Kontak & media sosial. Ganti dengan akun asli sebelum online. */
export const EMAIL = "halo@webkuni.id";
export const INSTAGRAM_URL = "https://www.instagram.com/webkuniofficial/";
export const TIKTOK_URL = "https://tiktok.com/@webkuni.id";
export const ALAMAT = { kota: "Surakarta", provinsi: "Jawa Tengah" };

export const navLinks = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#produk", label: "Produk" },
  { href: "#harga", label: "Harga" },
  { href: "#contoh", label: "Contoh" },
  { href: "#faq", label: "FAQ" },
];

export type Kategori = "Bisnis" | "Toko" | "Edukasi" | "Acara & Sosial" | "Sistem";

export const kategori: ("Semua" | Kategori)[] = ["Semua", "Bisnis", "Toko", "Edukasi", "Acara & Sosial"];

/** `sekali`: bayar sekali pakai (mis. undangan), bukan per tahun */
/** `hargaNormal`: harga sebelum promo, tampil dicoret */
type Produk = {
  nama: string;
  desk: string;
  harga: string;
  hargaNormal?: string;
  /** biaya perpanjangan per tahun, mengikuti paket yang setara */
  perpanjangan?: string;
  kategori: Kategori;
  sekali?: boolean;
};

/** Label promo di kartu paket utama. */
export const LABEL_PROMO = "Diskon";

/** "Rp199rb" / "Rp1,29jt" → 199000 / 1290000 */
export const angkaRupiah = (s: string) => {
  const m = s.match(/Rp([\d,]+)(rb|jt)/);
  return m ? parseFloat(m[1].replace(",", ".")) * (m[2] === "jt" ? 1e6 : 1e3) : 0;
};

/** Harga per tahun dibagi 12, dibulatkan ke ribuan: 199000 → "Rp17rb" */
export const setaraBulan = (tahunan: number) => `Rp${Math.round(tahunan / 12 / 1000)}rb`;

/** Jenis website yang ditawarkan saat ini. */
export const produk: Produk[] = [
  { nama: "Landing Page", desk: "Satu halaman untuk promo, jasa, atau iklan.", harga: "Rp399rb", hargaNormal: "Rp599rb", perpanjangan: "Rp199rb", kategori: "Bisnis" },
  { nama: "Company Profile", desk: "Profil usaha lengkap dengan layanan, tim, dan kontak.", harga: "Rp699rb", hargaNormal: "Rp1,05jt", perpanjangan: "Rp399rb", kategori: "Bisnis" },
  { nama: "Portofolio & Personal", desk: "1 halaman berbasis template untuk karya dan CV freelancer atau kreator.", harga: "Rp199rb", perpanjangan: "Rp99rb", kategori: "Bisnis" },
  { nama: "Blog & Berita", desk: "Website artikel dengan kategori, pencarian, dan SEO.", harga: "Rp799rb", perpanjangan: "Rp399rb", kategori: "Bisnis" },
  { nama: "Toko Online", desk: "Katalog produk dan keranjang, pesanan masuk ke WhatsApp.", harga: "Rp1,19jt", hargaNormal: "Rp1,79jt", perpanjangan: "Rp599rb", kategori: "Toko" },
  { nama: "Restoran & Menu Digital", desk: "Menu berfoto dan QR meja, pesanan masuk ke WhatsApp.", harga: "Rp699rb", perpanjangan: "Rp399rb", kategori: "Toko" },
  { nama: "Properti & Katalog", desk: "Daftar rumah atau kendaraan dengan filter, tanya langsung via WhatsApp.", harga: "Rp999rb", perpanjangan: "Rp599rb", kategori: "Toko" },
  { nama: "Sekolah & Pesantren", desk: "Profil, berita, info PPDB, dan galeri kegiatan.", harga: "Rp1,29jt", perpanjangan: "Rp599rb", kategori: "Edukasi" },
  { nama: "Undangan Digital", desk: "Undangan pernikahan atau acara dengan RSVP.", harga: "Rp99rb", kategori: "Acara & Sosial", sekali: true },
  { nama: "Donasi & Yayasan", desk: "Galeri program, laporan kegiatan, dan info rekening donasi.", harga: "Rp699rb", perpanjangan: "Rp399rb", kategori: "Acara & Sosial" },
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
  /** harga tahun pertama (sudah termasuk pembuatan) */
  harga: string;
  hargaAngka: number;
  /** harga normal sebelum promo, tampil dicoret */
  hargaNormal: number;
  /** biaya perpanjangan per tahun, tetap */
  perpanjangan: number;
  fitur: string[];
  laris?: boolean;
};

/** Semua paket: bayar tahun pertama, lalu perpanjangan tahunan dengan harga tetap. */
export const paket: Paket[] = [
  {
    nama: "Landing Page",
    desk: "Satu halaman untuk promo, jasa, atau personal branding. Langsung online dan siap dibagikan.",
    harga: "Rp399rb",
    hargaAngka: 399000,
    hargaNormal: 599000,
    perpanjangan: 199000,
    fitur: ["1 halaman, hingga 7 section", "Domain .my.id (upgrade .com +Rp150rb/thn)", "Tombol WhatsApp & form kontak", "Ubah isi lewat WhatsApp 2x/bulan", "1x revisi"],
  },
  {
    nama: "Company Profile",
    desk: "Website resmi untuk UMKM, kantor, atau komunitas.",
    harga: "Rp699rb",
    hargaAngka: 699000,
    hargaNormal: 1050000,
    perpanjangan: 399000,
    laris: true,
    fitur: ["Sampai 5 halaman", "SEO dasar & Google Maps", "Dashboard edit konten", "3x revisi"],
  },
  {
    nama: "Toko Online",
    desk: "Pesanan langsung masuk ke WhatsApp Anda. Tanpa biaya bulanan dan tanpa batas pesanan.",
    harga: "Rp1,19jt",
    hargaAngka: 1190000,
    hargaNormal: 1790000,
    perpanjangan: 599000,
    fitur: ["Sampai 100 produk", "Keranjang & pesan via WhatsApp", "Tanpa batas jumlah pesanan", "Kategori & pencarian", "Dashboard kelola produk", "3x revisi"],
  },
];

/** Sudah termasuk di semua paket. `ikon` dipetakan di Harga.tsx. */
export const termasuk = [
  { ikon: "domain", judul: "Domain atas nama Anda", desk: "Landing Page & Portofolio pakai .my.id, paket lain bisa .com atau .id." },
  { ikon: "desain", judul: "Desain bebas pilih referensi", desk: "Kirim contoh website yang Anda suka, kami sesuaikan." },
  { ikon: "server", judul: "Server & keamanan diurus kami", desk: "Hosting, gembok https (SSL), dan perpanjangannya." },
  { ikon: "backup", judul: "Backup setiap minggu", desk: "Data tetap aman kalau terjadi masalah." },
  { ikon: "bug", judul: "Error diperbaiki gratis", desk: "Selama website aktif, perbaikan tanpa biaya tambahan." },
] as const;

export const layananMini = [
  { nama: "Setup domain & hosting", desk: "Website sudah jadi? Kami sambungkan domain, pasang SSL, dan online-kan.", harga: "Rp75rb" },
  { nama: "Undangan digital", desk: "Pernikahan atau acara dengan RSVP dan peta.", harga: "Rp99rb" },
  { nama: "Perbaikan website", desk: "Untuk website dari tempat lain: tampilan rusak, form error, atau lambat.", harga: "mulai Rp50rb" },
  { nama: "Pindah ke Webkuni", desk: "Website lama dipindahkan ke server kami, lalu kami yang urus.", harga: "Rp99rb" },
  { nama: "Perawatan bulanan", desk: "Backup, update isi, dan pemantauan untuk website dari tempat lain.", harga: "Rp100rb/bln" },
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
    q: "Biaya perpanjangan itu untuk apa?",
    a: "Untuk domain, hosting, SSL, backup rutin, perbaikan error, dan perubahan isi. Semuanya kami urus, jadi Anda tidak perlu memperpanjang ke mana-mana. Harganya tetap setiap tahun.",
  },
  {
    q: "Bagaimana kalau lupa atau tidak memperpanjang?",
    a: "Kami ingatkan lewat WhatsApp 30 hari sebelumnya, dan website tetap online selama 14 hari setelah jatuh tempo. Kalau memang tidak diperpanjang, domain tetap atas nama Anda dan semua isi website kami serahkan.",
  },
  {
    q: "Berapa lama pengerjaannya?",
    a: "Landing page 3–5 hari kerja, company profile 5–10 hari kerja, dan toko online 1–2 minggu, tergantung jumlah produk.",
  },
  {
    q: "Apakah sudah termasuk domain dan hosting?",
    a: "Sudah. Domain, hosting, dan SSL kami yang urus dan perpanjang setiap tahun, jadi Anda tidak perlu mengurus apa pun.",
  },
  {
    q: "Bagaimana pelanggan memesan di toko online?",
    a: "Pelanggan memilih produk dan mengisi keranjang, lalu pesanannya terkirim ke WhatsApp Anda lengkap dengan daftar barang dan totalnya. Pembayaran lewat rekening atau QRIS milik Anda sendiri.",
  },
  {
    q: "Bisa diubah sendiri tanpa coding?",
    a: "Bisa. Paket Company Profile dan Toko Online punya dashboard untuk mengganti teks, gambar, dan produk kapan saja. Untuk Landing Page, kirim perubahannya lewat WhatsApp dan kami ubahkan, 2x per bulan.",
  },
  {
    q: "Apakah website jadi milik saya?",
    a: "Ya. Domain didaftarkan atas nama Anda, dan seluruh isi website (teks, foto, data pesanan) milik Anda. Kami hanya mengurus sisi teknisnya supaya Anda tidak repot.",
  },
  {
    q: "Kalau ada error setelah website online?",
    a: "Kami perbaiki tanpa biaya tambahan selama website aktif. Cukup kabari lewat WhatsApp, termasuk kalau tampilan rusak, form tidak terkirim, atau website terasa lambat.",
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
/** Isi dengan kisaran biaya perpanjangan bila ingin ditampilkan di FAQ; null = tidak ditampilkan. */
export const biayaPerpanjangan: string | null = null;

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
