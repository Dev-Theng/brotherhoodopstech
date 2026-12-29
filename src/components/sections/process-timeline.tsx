"use client";

import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { Tabs as Primitive } from "radix-ui";
import { useState } from "react";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";

export function ProcessTimeline() {
  const t = useTranslations("process");
  const [active, setActive] = useState(0);
  return (
    <Section id="process">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
      <Primitive.Root value={String(active)} onValueChange={(v) => setActive(Number(v))}>
        <Primitive.List aria-label={t("eyebrow")} className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          <span aria-hidden className="absolute top-7 right-[6.25%] left-[6.25%] hidden h-0.5 bg-border lg:block">
            <m.span className="block h-full origin-left bg-linear-to-r from-blue to-cyan" initial={false} animate={{ scaleX: active / (processSteps.length - 1) }} />
          </span>
          {processSteps.map(({ key, icon: Icon }, i) => (
            <Primitive.Trigger key={key} value={String(i)} className="group relative flex min-w-0 flex-col items-center gap-2 text-center">
              <span className={cn("grid size-14 place-items-center rounded-2xl border transition-all group-hover:border-blue", i <= active ? "border-blue bg-blue text-white shadow-soft" : "bg-card text-muted")}>
                <Icon aria-hidden className="size-6" />
              </span>
              <span className="text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className={cn("text-sm font-semibold", i !== active && "text-muted")}>{t(`steps.${key}.title`)}</span>
            </Primitive.Trigger>
          ))}
        </Primitive.List>
        {processSteps.map(({ key }, i) => (
          <Primitive.Content key={key} value={String(i)} className="mx-auto mt-10 max-w-4xl animate-in rounded-3xl border bg-surface p-8 text-center fade-in-0 slide-in-from-bottom-2">
            <h3 className="text-xl font-bold">{t(`steps.${key}.title`)}</h3>
            <p className="mt-2 text-muted">{t(`steps.${key}.desc`)}</p>
            <div className="mt-6 grid gap-4 text-left md:grid-cols-3">
              {(["weDo", "youPrepare", "youReceive"] as const).map((part) => (
                <div key={part} className="rounded-2xl border bg-card p-5">
                  <h4 className="text-sm font-bold text-accent">{t(part)}</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">
                    {(t.raw(`steps.${key}.${part}`) as string[]).map((entry) => <li key={entry}>{entry}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Primitive.Content>
        ))}
      </Primitive.Root>
    </Section>
  );
}
