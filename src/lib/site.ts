/** Alamat website. Atur NEXT_PUBLIC_SITE_URL di .env saat sudah punya domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webkuni.my.id").replace(/\/$/, "");
export const SITE_NAME = "WebKuni";
export const SITE_DESC =
  "Webkuni membuat landing page, company profile, toko online, dan undangan digital untuk UMKM. Mulai Rp99rb, selesai dalam hitungan hari.";
