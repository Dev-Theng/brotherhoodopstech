"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { portfolioIsSample, projectCategories, projects } from "@/data/content";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function Portfolio({ showHeading = true }: { showHeading?: boolean }) {
  const t = useTranslations("portfolio");
  const common = useTranslations("common");
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === "all" || p.category === filter);
  const Title = showHeading ? "h3" : "h2";

  return (
    <>
      {portfolioIsSample && <p className="mx-auto mb-8 max-w-2xl rounded-2xl border border-dashed border-blue/40 bg-blue/5 px-4 py-3 text-center text-sm">{t("sampleNotice")}</p>}
      <div role="group" aria-label={t("filter")} className="mb-10 flex flex-wrap justify-center gap-2">
        {projectCategories.map((c) => (
          <Button key={c} size="sm" variant={filter === c ? "default" : "outline"} aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {t(`categories.${c}`)}
          </Button>
        ))}
      </div>
      {visible.length === 0 && <p className="text-center text-muted">{t("empty")}</p>}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug} className="animate-in duration-300 fade-in-0 zoom-in-95">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
              <div className="relative overflow-hidden">
                <Image src={p.image} width={800} height={460} alt="" unoptimized className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
                {portfolioIsSample && <Badge className="absolute top-3 left-3 border-transparent bg-white text-navy">{t("sample")}</Badge>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold text-accent">{t("industry")}: {t(`items.${p.key}.industry`)}</p>
                <Title className="mt-1.5 text-lg font-bold">{t(`items.${p.key}.name`)}</Title>
                <ul aria-label={t("stack")} className="mt-3 mb-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => <li key={s} className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-muted">{s}</li>)}
                </ul>
                <Button variant="outline" size="sm" className="mt-auto" onClick={() => setSelected(p)}>
                  {common("viewDetails")}<span className="sr-only">: {t(`items.${p.key}.name`)}</span>
                </Button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent closeLabel={common("close")}>
            <DialogTitle className="pr-10 text-2xl font-extrabold">{t(`items.${selected.key}.name`)}</DialogTitle>
            <p className="mt-2 flex flex-wrap gap-2">
              {portfolioIsSample && <Badge>{t("sample")}</Badge>}
              <Badge>{t(`items.${selected.key}.industry`)}</Badge>
              <Badge>{t(`categories.${selected.category}`)}</Badge>
            </p>
            <Image src={selected.image} width={800} height={460} alt="" unoptimized className={cn("mt-5 h-auto w-full rounded-2xl")} />
            <DialogDescription className="mt-5 text-muted">{t(`items.${selected.key}.desc`)}</DialogDescription>
            {(["problem", "solution"] as const).map((part) => (
              <div key={part} className="mt-4">
                <h3 className="font-bold">{t(part)}</h3>
                <p className="mt-1 text-muted">{t(`items.${selected.key}.${part}`)}</p>
              </div>
            ))}
            <h3 className="mt-4 font-bold">{t("features")}</h3>
            <ul className="mt-1 grid list-disc gap-x-8 pl-5 text-muted sm:grid-cols-2">
              {(t.raw(`items.${selected.key}.features`) as string[]).map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <p className="mt-4 text-sm"><strong>{t("stack")}:</strong> {selected.stack.join(", ")}</p>
            <Button asChild className="mt-6 w-full"><Link href="/contact">{t("cta")}</Link></Button>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
