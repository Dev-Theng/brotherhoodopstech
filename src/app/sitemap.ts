import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { articles } from "@/data/content";
import { solutionSlugs } from "@/data/solutions";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services", "/solutions", "/portfolio", "/insights", "/contact", "/request-demo", "/privacy-policy", "/terms",
    ...solutionSlugs.map((s) => `/solutions/${s}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    })),
  );
}
