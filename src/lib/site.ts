/** Alamat website. Atur NEXT_PUBLIC_SITE_URL di .env saat sudah punya domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webkuni.id").replace(/\/$/, "");
export const SITE_NAME = "Webkuni";
export const SITE_DESC =
  "Webkuni membuat landing page, company profile, toko online, undangan digital, dan aplikasi untuk UMKM. Mulai Rp149rb, selesai dalam hitungan hari.";
