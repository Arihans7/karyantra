import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { getIndustries } from "@/lib/industries";
import { languages } from "@/lib/seo";
import { getServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { getProjects } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/industries", "/work", "/repeat-work-calculator", "/about", "/contact",
    ...getServices("en").map((s) => `/services/${s.slug}`),
    ...getIndustries("en").map((i) => `/industries/${i.slug}`),
    ...getProjects("en").map((p) => `/work/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    (["en", "mr"] as const).map((locale) => ({
      url: SITE_URL + localePath(locale, path),
      alternates: { languages: languages(path, SITE_URL) },
    })),
  );
}
