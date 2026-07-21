import { useEffect } from "react";

const SITE_URL = "https://www.ptnnnbersaudaraindonesia.com";
const SITE_NAME = "PT NNN Bersaudara Indonesia";
const TITLE = "PT NNN Bersaudara Indonesia | Pipa HDPE, Pompa Dewatering & Transportasi Balikpapan";
const DESCRIPTION =
  "PT NNN Bersaudara Indonesia — penyedia pipa HDPE, rental pompa dewatering, rental pompa lumpur, dan transportasi proyek di Balikpapan, Kalimantan Timur. Melayani sektor tambang, konstruksi, dan industri.";
const KEYWORDS =
  "pipa HDPE Balikpapan, rental pompa dewatering Kalimantan, pompa lumpur tambang, transportasi proyek Kalimantan Timur, sewa pipa HDPE, PT NNN Bersaudara, pompa dewatering tambang, lowboy trailer Balikpapan";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+62-813-5218-015",
  email: "sales@nnnbersaudara.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "JL. DR SUTOMO NO. 71, RT 006, RW 000, Sumber Rejo",
    addressLocality: "Balikpapan Tengah",
    addressRegion: "Kalimantan Timur",
    postalCode: "76124",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.2654,
    longitude: 116.8312,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "17:00",
  },
  sameAs: [`https://wa.me/628135218015`],
  areaServed: {
    "@type": "State",
    name: "Kalimantan Timur",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan PT NNN Bersaudara Indonesia",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Penjualan Pipa HDPE" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Penyewaan Pipa HDPE" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Rental Pompa Dewatering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Rental Pompa Lumpur" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Transportasi Proyek" } },
    ],
  },
};

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export default function SEO({ googleVerificationCode }: { googleVerificationCode?: string }) {
  useEffect(() => {
    // Title
    document.title = TITLE;

    // Basic SEO
    setMeta("description", DESCRIPTION);
    setMeta("keywords", KEYWORDS);
    setMeta("robots", "index, follow");
    setMeta("author", SITE_NAME);
    setMeta("language", "id");

    // Canonical
    setLink("canonical", SITE_URL);

    // Open Graph (Facebook, WhatsApp preview)
    setMeta("og:type", "website", true);
    setMeta("og:url", SITE_URL, true);
    setMeta("og:title", TITLE, true);
    setMeta("og:description", DESCRIPTION, true);
    setMeta("og:image", OG_IMAGE, true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "630", true);
    setMeta("og:site_name", SITE_NAME, true);
    setMeta("og:locale", "id_ID", true);

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", TITLE);
    setMeta("twitter:description", DESCRIPTION);
    setMeta("twitter:image", OG_IMAGE);

    // Google Search Console verification
    if (googleVerificationCode) {
      setMeta("google-site-verification", googleVerificationCode);
    }

    // JSON-LD Structured Data
    const scriptId = "nnn-jsonld";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(JSON_LD);

    return () => {
      // Cleanup tidak diperlukan karena meta tags bersifat persistent
    };
  }, [googleVerificationCode]);

  return null;
}
