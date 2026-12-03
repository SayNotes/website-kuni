/**
 * Foto asli dari Unsplash (lisensi Unsplash: gratis untuk komersial, tanpa wajib atribusi).
 * Dimuat langsung dari CDN Unsplash, ukuran diatur lewat parameter URL.
 * Ganti dengan foto produk Anda sendiri kapan saja.
 */
type Foto = { src: string; alt: string; sumber: string };

const f = (id: string, alt: string, slug: string): Foto => ({
  src: `https://images.unsplash.com/${id}`,
  alt,
  sumber: `https://unsplash.com/photos/${slug}`,
});

export function ukuran(foto: Foto, w: number, h?: number) {
  const p = new URLSearchParams({ w: String(w), q: "75", auto: "format", fit: "crop" });
  if (h) p.set("h", String(h));
  return `${foto.src}?${p.toString()}`;
}

export const fotoKopi = {
  latte: f("photo-1760163178873-7644a924519e", "Secangkir latte dengan latte art", "a-cup-of-coffee-with-latte-art-on-a-saucer-T3fFz5W0Foc"),
  gayo: f("photo-1523247452367-d68f888d4b80", "Biji kopi sangrai dalam cangkir putih", "round-white-ceramic-mug-with-coffee-beans-lgS6EZq1HGU"),
  toraja: f("photo-1597472608214-05bb98cb7d03", "Biji kopi dalam mangkuk kaca", "brown-coffee-beans-in-clear-glass-bowl-pq2n0xcZzDA"),
  kintamani: f("photo-1733860398142-65700ede69d2", "Biji kopi dalam mangkuk putih kecil", "a-small-white-bowl-filled-with-coffee-beans-PiJWQcX7hS8"),
};

export const fotoKue = {
  utama: f("photo-1606890737304-57a1ca8a5b62", "Kue cokelat tiga lapis dengan krim dan ceri", "chocolate-cake-with-cherries-and-cream-6jHpcBPw7i8"),
  berry: f("photo-1761637604809-735817ea2bd2", "Sepotong kue lapis dengan buah beri", "a-slice-of-layered-cake-with-berries-on-top-ybiz5RhS3Sw"),
  stroberi: f("photo-1602663491496-73f07481dbea", "Kue stroberi dengan krim putih", "white-and-red-strawberry-cake-fENvSZUzbzU"),
  cheesecake: f("photo-1533134242443-d4fd215305ad", "Sepotong cheesecake blueberry", "slice-blueberry-cheesecake-pie-on-white-ceramic-plate-LGNxQzYmeUk"),
};

/** Foto untuk deretan "Contoh tampilan" (semua bebas dipakai, lisensi Unsplash). */
export const fotoContoh = {
  dokter: f("photo-1612349317150-e413f6a5b16d", "Dokter berkacamata dengan kemeja putih", "man-in-white-dress-shirt-wearing-black-framed-eyeglasses-pTrhfmj2jDA"),
  rumah: f("photo-1613490493576-7fde63acd811", "Rumah modern dua lantai berwarna putih", "white-and-brown-concrete-building-hHz4yrvxwlA"),
  rumah2: f("photo-1580587771525-78b9dba3b914", "Rumah modern dengan halaman rumput", "white-and-brown-concrete-building-under-blue-sky-during-daytime-_TPTXZd9mOo"),
  pengantin: f("photo-1591604466107-ec97de577aff", "Pengantin pria dan wanita bergandengan", "man-in-gray-suit-and-woman-in-white-wedding-dress-1Bs2sZ9fD2Q"),
  sepatuMerah: f("photo-1542291026-7eec264c27ff", "Sepatu lari merah", "unpaired-red-nike-sneaker-164_6wVEHfI"),
  sepatuHijau: f("photo-1606107557195-0e29a4b5b4aa", "Sepatu olahraga hijau hitam", "green-and-black-nike-athletic-shoe-kP6knT7tjn4"),
  sepatuPastel: f("photo-1595950653106-6c9ebd614d3a", "Sepatu warna pastel", "pastel-sneakers-on-geometric-surface-jvoZ-Aux9aw"),
  sepatuPutih: f("photo-1600269452121-4f2416e55c28", "Sepatu putih di atas pakaian olahraga", "white-sneaker-on-athletic-clothing-SD9Jyl1xNQ4"),
  kelas: f("photo-1509062522246-3755977927d7", "Siswa di kelas bersama guru", "students-in-classroom-with-teacher-presenting-zFSo6bnZJTw"),
  pantai: f("photo-1573790387438-4da905039392", "Pantai berpasir putih di bawah tebing Nusa Penida", "diamond-beach-in-nusa-penida-OOTEpsO2eV0"),
  crane: f("photo-1535732759880-bbd5c7265e3f", "Crane menara di proyek bangunan", "low-angle-photography-of-gray-tower-crane-ESZRBtkQ_f8"),
  prewed: f("photo-1532712938310-34cb3982ef74", "Pasangan pengantin berjalan di bukit", "a-bride-and-groom-walking-on-a-hill-IfjHaIoAoqE"),
  fotografer: f("photo-1554080353-a576cf803bda", "Perempuan memotret dengan kamera", "woman-using-camera-2Wv9VnwzeeI"),
  sawah: f("photo-1555400038-63f5ba517a47", "Sawah terasering Tegalalang, Bali", "rice-terraces-in-tegelalang-bali--2WlTWZLnRc"),
  pura: f("photo-1544644181-1484b3fdfc62", "Pura Ulun Danu Bratan di tepi danau", "pura-ulun-danu-bratan-indonesia-U_i6h9Y50wQ"),
  tim: f("photo-1522071820081-009f0129c71c", "Tim bekerja bersama dengan laptop", "group-of-people-using-laptop-computer-QckxruozjRg"),
};
