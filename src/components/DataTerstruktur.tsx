import { INSTAGRAM_URL, WA_NUMBER } from "@/lib/data";
import { SITE_DESC, SITE_NAME, SITE_URL } from "@/lib/site";

/** Data terstruktur (schema.org) agar Google paham Webkuni adalah jasa lokal. */
export function DataTerstruktur() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/opengraph-image`,
    description: SITE_DESC,
    telephone: `+${WA_NUMBER}`,
    sameAs: [INSTAGRAM_URL],
    email: "halo@webkuni.id",
    priceRange: "Rp99.000 – Rp1.290.000",
    areaServed: { "@type": "Country", name: "Indonesia" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surakarta",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
  };

  // WebSite: membantu Google menampilkan nama "WebKuni" di hasil pencarian.
  const situs = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["Webkuni", "webkuni.my.id"],
    url: SITE_URL,
    inLanguage: "id-ID",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([situs, data]).replace(/</g, "\\u003c") }}
    />
  );
}
