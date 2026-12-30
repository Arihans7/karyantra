import type { Metadata } from "next";
import { localePath, type Locale } from "./i18n";
import { SITE, SITE_URL } from "./site";
import { ui } from "./ui";

/** Tells search engines that a page exists in both languages. */
export const languages = (path: string, base = "") => ({
  "en-IN": base + path,
  "mr-IN": base + localePath("mr", path),
  "x-default": base + path,
});

const SHARE_IMAGE = {
  en: { url: "/opengraph-image", width: 1200, height: 630, alt: "Karyantra: give your repeat work to a machine" },
  mr: { url: "/share-mr.png", width: 1200, height: 630, alt: "Karyantra: रोजचे तेच ते काम मशीनवर सोपवा" },
};

export function pageMeta(locale: Locale, opts: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const { title, description, path, absolute } = opts;
  const image = SHARE_IMAGE[locale];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: localePath(locale, path), languages: languages(path) },
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      siteName: SITE.name,
      locale: locale === "mr" ? "mr_IN" : "en_IN",
      alternateLocale: locale === "mr" ? "en_IN" : "mr_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function layoutMeta(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: ui(locale).siteTitle, template: "%s | Karyantra" },
    description: ui(locale).siteDescription,
    applicationName: SITE.name,
    authors: SITE.founders.map((name) => ({ name })),
    creator: SITE.name,
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    // Paste the code from Google Search Console here, or set it in Vercel.
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;

export const areaServed = [
  { "@type": "City", name: SITE.city },
  { "@type": "State", name: SITE.state },
  { "@type": "Country", name: "India" },
];

export const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: SITE.name,
      alternateName: "कार्यंत्र",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon`,
      image: `${SITE_URL}/opengraph-image`,
      description: ui("en").siteDescription,
      email: SITE.email,
      telephone: SITE.phone,
      areaServed,
      address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.state, addressCountry: "IN" },
      founder: SITE.founders.map((name) => ({ "@type": "Person", name })),
      knowsAbout: ["Web development", "Web applications", "Business process automation", "Booking systems", "Admin dashboards"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "IN",
        availableLanguage: ["English", "Marathi"],
      },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE.name, inLanguage: ["en-IN", "mr-IN"], publisher: { "@id": ORG_ID } },
  ],
};

export const breadcrumbLd = (locale: Locale, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${localePath(locale, item.path)}`,
  })),
});

export const providerRef = { "@id": ORG_ID };
