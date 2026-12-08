import type { Metadata } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/caveat";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@/components/Analytics";
import { SITE_DESC, SITE_URL } from "@/lib/site";
import { SKRIP_TEMA } from "@/components/TombolTema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Jasa Pembuatan Website UMKM | WebKuni",
  description: SITE_DESC,
  icons: { icon: "/logo-wk.png" },
  openGraph: {
    title: "Jasa Pembuatan Website UMKM | WebKuni",
    description:
      "Landing page, company profile, hingga toko online yang pesanannya masuk ke WhatsApp. Mulai Rp399rb.",
    locale: "id_ID",
    type: "website",
    siteName: "WebKuni",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION && { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_TEMA }} />
      </head>
      <body className="min-h-full">
        <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
        <Toaster theme="system" position="bottom-center" richColors={false} />
        <Analytics />
      </body>
    </html>
  );
}
