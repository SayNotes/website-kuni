import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Webkuni — Jasa pembuatan website dan toko online untuk UMKM";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar pratinjau saat link Webkuni dibagikan di WhatsApp, Instagram, dll. */
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-wk.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(180deg, #f7f9fc 0%, #e6f0f9 100%)",
          color: "#0f1f33",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={104} height={52} alt="" />
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1.5 }}>webkuni</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 84, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>
            Website rapi untuk usaha Anda.
          </span>
          <span style={{ marginTop: 24, fontSize: 32, color: "#56677c" }}>
            Landing page, company profile, toko online. Mulai Rp199rb.
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Konsultasi gratis via WhatsApp", "DP 50%", "SSL gratis"].map((t) => (
            <span
              key={t}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 14,
                background: t.startsWith("Konsultasi") ? "#2364aa" : "#ffffff",
                color: t.startsWith("Konsultasi") ? "#ffffff" : "#0f1f33",
                fontSize: 26,
                boxShadow: "0 1px 3px rgba(16,24,40,0.15)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
