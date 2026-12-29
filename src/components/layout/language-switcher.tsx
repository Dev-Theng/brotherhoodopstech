"use client";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels = { en: "EN", km: "ខ្មែរ" } as const;

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const current = useLocale();
  const pathname = usePathname();
  return (
    <div role="group" aria-label={t("language")} className="flex shrink-0 rounded-full border bg-card p-0.5 text-xs font-bold">
      {routing.locales.map((locale) => (
        // A full page load keeps <html lang>, fonts and theme in step.
        <a
          key={locale}
          href={getPathname({ href: pathname, locale })}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          onClick={(e) => { e.currentTarget.href = getPathname({ href: pathname, locale }) + window.location.search; }}
          className={cn("rounded-full px-2.5 py-1.5", locale === current ? "bg-blue text-white" : "text-muted hover:text-foreground")}
        >
          {labels[locale]}
        </a>
      ))}
    </div>
  );
}
