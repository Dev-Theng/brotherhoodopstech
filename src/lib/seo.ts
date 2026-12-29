import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { company } from "@/config/company";
import { siteUrl } from "@/config/site";
import { routing } from "@/i18n/routing";

export function pageMetadata({ locale, path = "", title, description }: { locale: string; path?: string; title: string; description: string }): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  const image = { url: `${siteUrl}/${locale}/opengraph-image`, width: 1200, height: 630, alt: company.name };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
        "x-default": `${siteUrl}/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: { type: "website", url, title, description, siteName: company.name, locale: locale === "km" ? "km_KH" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Metadata for a simple page whose title and description come from messages. */
export async function staticMetadata(params: Promise<{ locale: string }>, path: string, titleKey: string, descriptionKey: string) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return pageMetadata({ locale, path, title: t(titleKey), description: t(`meta.${descriptionKey}`) });
}
