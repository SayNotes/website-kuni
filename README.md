# Webkuni

Website jasa pembuatan website, toko online, dan aplikasi — dibangun dengan Next.js 16, Tailwind CSS 4, dan Motion.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Build produksi

```bash
npm run build
npm start
```

## Mengubah konten

Semua teks, harga, paket, layanan, FAQ, dan nomor WhatsApp ada di `src/lib/data.ts`.
Ganti `WA_NUMBER` dengan nomor WhatsApp asli (format 62xxxxxxxxxx).

## Struktur

- `src/app` — layout, halaman utama, CSS global (token warna & font)
- `src/components` — tiap bagian halaman (Hero, Produk, Contoh, Harga, LayananMini, CaraKerja, Faq, Penutup)
- `src/components/BuildingBrowser.tsx` — animasi hero: website "dirakit" dari struktur → desain → online

Font di-host sendiri lewat `@fontsource-variable` (Bricolage Grotesque & Plus Jakarta Sans), jadi build tidak butuh akses ke Google Fonts.
