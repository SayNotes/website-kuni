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
- `src/components/ui` — komponen shadcn/ui (Tooltip, Command, Drawer, dll.)
- `src/components` — tiap bagian halaman (Hero, Langkah, Fitur, SebelumSesudah, Produk, Contoh, Harga, LayananMini, Faq, Penutup)
- `src/components/BuildingBrowser.tsx` — animasi hero: website "dirakit" dari struktur → desain → online

Font di-host sendiri lewat `@fontsource` (Instrument Sans, DM Mono, Caveat). Logo WK ada di `public/logo-wk.png`. Tekan Ctrl+K untuk menu pencarian, jadi build tidak butuh akses ke Google Fonts.

## Sebelum online

1. Ganti `WA_NUMBER` di `src/lib/data.ts` dan email di `src/components/Penutup.tsx` serta `src/components/DataTerstruktur.tsx`.
2. Salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SITE_URL` (domain asli) dan, bila perlu, `NEXT_PUBLIC_GA_ID` (Google Analytics 4). Klik tombol WhatsApp tercatat sebagai event `klik_whatsapp`.
3. Isi `portofolio`, `testimoni`, `pemilik`, dan `biayaPerpanjangan` di `src/lib/data.ts`. Bagian-bagian itu hanya tampil setelah diisi; saat `npm run dev` yang masih kosong muncul sebagai kotak putus-putus.

SEO yang sudah ada: gambar pratinjau link (`/opengraph-image`), `sitemap.xml`, `robots.txt`, dan data terstruktur schema.org.

## Kredit aset

- Foto kopi dan kue di mockup hero serta perbandingan Sebelum/Sesudah berasal dari [Unsplash](https://unsplash.com/license) (gratis untuk komersial) dan dimuat langsung dari CDN Unsplash. Daftar dan link sumbernya ada di `src/lib/foto.ts`. Ganti dengan foto Anda sendiri kapan saja.

- Ikon teknologi di `src/lib/ikon-stack.ts` dari [Simple Icons](https://simpleicons.org) (CC0). Logo adalah merek dagang pemiliknya masing-masing.
