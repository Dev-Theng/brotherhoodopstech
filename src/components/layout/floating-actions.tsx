"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/ui/brand-icons";
import { useScrolled } from "@/hooks/use-scrolled";
import { Link } from "@/i18n/navigation";
import { links } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const t = useTranslations("common");
  const scrolled = useScrolled(600);
  const telegram = "grid size-13 place-items-center rounded-full bg-[#1d8fd1] text-white shadow-lift transition-transform hover:scale-105";
  return (
    <aside aria-label={t("quickActions")} className="fixed right-4 bottom-4 z-30 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <button type="button" aria-label={t("scrollTop")} title={t("scrollTop")} inert={!scrolled}
        onClick={() => window.scrollTo({ top: 0 })}
        className={cn("grid size-11 place-items-center rounded-full border bg-card shadow-soft transition-all", scrolled ? "opacity-100" : "translate-y-2 opacity-0")}>
        <ArrowUp aria-hidden className="size-5" />
      </button>
      {links.telegram ? (
        <a href={links.telegram} target="_blank" rel="noopener noreferrer" aria-label={t("telegram")} title={t("telegram")} className={telegram}>
          <TelegramIcon className="size-6" />
        </a>
      ) : (
        <Link href="/contact" aria-label={t("telegram")} title={`Telegram: ${t("comingSoon")}`} className={telegram}>
          <TelegramIcon className="size-6" />
        </Link>
      )}
    </aside>
  );
}
