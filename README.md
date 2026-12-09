# Webkuni

Jasa pembuatan website, toko online, dan aplikasi untuk UMKM & bisnis.

🌐 **Live:** [webkuni.my.id](https://webkuni.my.id)

## Fitur

- Hero animasi — website "dirakit" dari struktur → desain → online
- Paket harga, layanan, portofolio, testimoni, dan FAQ
- 10 situs demo siap lihat (lihat di bawah)
- Menu pencarian cepat (`Ctrl+K`) dan mode terang/gelap
- Tombol WhatsApp mengambang, klik tercatat sebagai event `klik_whatsapp`
- SEO: Open Graph image, `sitemap.xml`, `robots.txt`, data terstruktur schema.org

## Situs demo

| Demo | Link |
|---|---|
| Company Profile | [/demo/company-profile](https://webkuni.my.id/demo/company-profile/) |
| Toko Online | [/demo/toko-online](https://webkuni.my.id/demo/toko-online/) |
| Landing Page | [/demo/landing-page](https://webkuni.my.id/demo/landing-page/) |
| Portofolio | [/demo/portofolio](https://webkuni.my.id/demo/portofolio/) |
| Undangan Digital | [/demo/undangan](https://webkuni.my.id/demo/undangan/) |
| Klinik | [/demo/klinik](https://webkuni.my.id/demo/klinik/) |
| Kursus | [/demo/kursus](https://webkuni.my.id/demo/kursus/) |
| Sekolah | [/demo/sekolah](https://webkuni.my.id/demo/sekolah/) |
| Properti | [/demo/properti](https://webkuni.my.id/demo/properti/) |
| Travel | [/demo/travel](https://webkuni.my.id/demo/travel/) |

## Teknologi

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · shadcn/ui

Font di-host sendiri lewat `@fontsource` (Instrument Sans, DM Mono, Caveat), jadi build tidak butuh akses ke Google Fonts.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk produksi:

```bash
npm run build
npm start
```

### Environment

Salin `.env.example` menjadi `.env.local`:

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domain situs (default `https://webkuni.my.id`) |
| `NEXT_PUBLIC_GA_ID` | Opsional — ID Google Analytics 4 |

## Struktur

- `src/app` — layout, halaman utama, CSS global (token warna & font)
- `src/components` — tiap bagian halaman (Hero, Langkah, Fitur, SebelumSesudah, Produk, Contoh, Harga, LayananMini, Faq, Penutup)
- `src/components/ui` — komponen shadcn/ui
- `src/lib/data.ts` — semua konten: teks, harga, paket, layanan, FAQ, kontak
- `public/demo` — situs demo statis

## Kontak

- WhatsApp: [0898-6025-862](https://wa.me/628986025862)
- Instagram: [@webkuniofficial](https://www.instagram.com/webkuniofficial/)
- Email: halo@webkuni.id

## Kredit aset

- Foto di mockup hero dan perbandingan Sebelum/Sesudah dari [Unsplash](https://unsplash.com/license); daftar sumber di `src/lib/foto.ts`.
- Ikon teknologi dari [Simple Icons](https://simpleicons.org) (CC0). Logo adalah merek dagang pemiliknya masing-masing.
