"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { solutions } from "@/data/solutions";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function MegaMenu({ active }: { active: boolean }) {
  const t = useTranslations("nav");
  const items = useTranslations("solutions.items");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), next ? 60 : 180);
  };

  return (
    <div ref={root} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="mega-menu" onClick={() => setOpen((o) => !o)}
        className={cn("flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap hover:bg-blue/10", active && "text-accent")}>
        {t("solutions")}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div id="mega-menu" hidden={!open} className="absolute inset-x-0 top-full animate-in pt-2 fade-in-0 slide-in-from-top-2">
        <div className="container-page">
          <div className="grid grid-cols-[16rem_1fr] gap-4 rounded-3xl border bg-card p-4 shadow-lift">
            <div className="flex flex-col justify-between rounded-2xl bg-linear-to-br from-navy to-blue p-6 text-white">
              <div>
                <p className="text-lg font-bold">{t("megaTitle")}</p>
                <p className="mt-2 text-sm text-white/80">{t("megaText")}</p>
              </div>
              <Link href="/solutions" onClick={() => setOpen(false)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                {t("allSolutions")} <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-1">
              {solutions.map(({ slug, key, icon: Icon }) => (
                <li key={slug}>
                  <Link href={`/solutions/${slug}`} onClick={() => setOpen(false)} className="flex h-full gap-3 rounded-2xl p-3 transition-colors hover:bg-surface">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue/10 text-accent"><Icon aria-hidden className="size-5" /></span>
                    <span>
                      <span className="block text-sm font-bold">{items(`${key}.name`)}</span>
                      <span className="mt-0.5 line-clamp-2 text-xs text-muted">{items(`${key}.short`)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
