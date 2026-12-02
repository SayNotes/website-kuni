import type { Metadata } from "next";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Webkuni — Jasa Pembuatan Website & Toko Online",
  description:
    "Webkuni membuat landing page, company profile, toko online, undangan digital, dan aplikasi untuk UMKM. Mulai Rp149rb, selesai dalam hitungan hari.",
  icons: { icon: "/logo-wk.png" },
  openGraph: {
    title: "Webkuni — Jasa Pembuatan Website & Toko Online",
    description:
      "Landing page, company profile, hingga toko online dengan pembayaran otomatis. Mulai Rp149rb.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full">
        <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
        <Toaster theme="light" position="bottom-center" richColors={false} />
      </body>
    </html>
  );
}
