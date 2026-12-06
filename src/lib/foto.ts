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
