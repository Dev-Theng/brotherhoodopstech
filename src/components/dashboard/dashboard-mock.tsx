"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { DashboardVariant } from "@/types";
import { AreaChart, BarChart, Donut } from "./charts";

type Sample = { kpis: string[]; week: number[]; month: number[]; split: number[]; rows: string[]; bars?: boolean };

// Illustrative figures only. They are labelled "sample data" in the interface.
const samples: Record<DashboardVariant, Sample> = {
  exchange: { kpis: ["$18,420", "126", "4,100"], week: [32, 48, 41, 62, 55, 71, 68], month: [40, 46, 52, 49, 58, 66, 61, 70, 76, 72], split: [46, 27, 17, 10], rows: ["$500", "฿12,000", "៛400,000"] },
  restaurant: { kpis: ["$1,280", "12", "7"], week: [12, 22, 48, 39, 28, 55, 72], month: [30, 34, 41, 38, 52, 49, 57, 63, 60, 68], split: [38, 31, 19, 12], rows: ["$24.50", "$61.00", "$9.75"], bars: true },
  pos: { kpis: ["$2,940", "184", "$15.98"], week: [44, 52, 47, 63, 58, 82, 74], month: [42, 50, 46, 55, 61, 57, 68, 72, 70, 81], split: [41, 33, 16, 10], rows: ["$32.40", "$8.75", "$54.10"], bars: true },
  pharmacy: { kpis: ["$860", "9", "3"], week: [28, 34, 31, 42, 39, 47, 44], month: [31, 29, 36, 40, 38, 45, 43, 48, 52, 50], split: [44, 28, 18, 10], rows: ["12d", "26d", "41d"] },
  ecommerce: { kpis: ["$3,510", "48", "17"], week: [21, 34, 30, 49, 58, 76, 64], month: [24, 30, 41, 37, 49, 55, 52, 66, 71, 78], split: [39, 30, 19, 12], rows: ["$42.00", "$18.50", "$96.00"] },
  logistics: { kpis: ["64", "23", "78%"], week: [38, 55, 49, 61, 72, 44, 30], month: [45, 48, 56, 52, 60, 67, 63, 70, 66, 74], split: [36, 29, 21, 14], rows: ["●●●", "●●○", "●○○"], bars: true },
  inventory: { kpis: ["$24.8k", "1,246", "14"], week: [62, 58, 66, 54, 71, 65, 77], month: [55, 61, 58, 67, 63, 72, 69, 75, 73, 80], split: [42, 26, 20, 12], rows: ["4", "6", "2"], bars: true },
  custom: { kpis: ["32", "8", "215"], week: [18, 29, 37, 42, 55, 61, 70], month: [20, 26, 33, 41, 46, 52, 60, 64, 72, 79], split: [40, 30, 18, 12], rows: ["●●○", "●○○", "●●●"] },
  hr: { kpis: ["48", "45", "3"], week: [92, 95, 90, 94, 88, 61, 40], month: [88, 91, 93, 89, 94, 92, 95, 90, 93, 94], split: [52, 22, 16, 10], rows: ["2d", "1d", "4h"], bars: true },
  accounting: { kpis: ["$12.6k", "$7.9k", "$3.1k"], week: [30, 46, 39, 58, 51, 67, 73], month: [34, 40, 37, 49, 56, 53, 62, 68, 65, 77], split: [45, 25, 18, 12], rows: ["$420", "$85", "$1,150"] },
};

export function DashboardMock({ variant, className }: { variant: DashboardVariant; className?: string }) {
  const t = useTranslations("dashboard");
  const common = useTranslations("common");
  const [range, setRange] = useState<"week" | "month">("week");
  const data = samples[variant];
  const name = t(`variants.${variant}.name`);
  const kpis = t.raw(`variants.${variant}.kpis`) as string[];
  const rows = t.raw(`variants.${variant}.rows`) as string[];
  const menu = t.raw(`variants.${variant}.menu`) as string[];
  const categories = t.raw("categories") as string[];
  const chartLabel = t(`variants.${variant}.chart`);
  const Chart = data.bars ? BarChart : AreaChart;

  return (
    <div role="group" aria-label={t("preview", { name })} className={cn("overflow-hidden rounded-3xl border bg-card text-left text-foreground shadow-lift", className)}>
      <div className="flex items-center gap-2 border-b bg-surface px-4 py-2.5">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-2 truncate text-xs font-semibold">{name}</span>
        <span className="ml-auto shrink-0 text-[0.65rem] text-muted">{common("sampleData")}</span>
      </div>
      <div className="flex">
        <ul aria-hidden className="hidden w-28 shrink-0 space-y-1 border-r p-2 text-[0.7rem] md:block">
          {menu.map((item, i) => (
            <li key={item} className={cn("truncate rounded-lg px-2.5 py-1.5", i === 0 ? "bg-blue font-semibold text-white" : "text-muted")}>{item}</li>
          ))}
        </ul>
        <div className="min-w-0 flex-1 space-y-3 p-3 sm:p-4">
          <dl className="grid grid-cols-3 gap-2">
            {kpis.map((label, i) => (
              <div key={label} className="rounded-xl border p-2.5">
                <dt className="truncate text-[0.65rem] text-muted" title={label}>{label}</dt>
                <dd className="text-base font-bold sm:text-lg">{data.kpis[i]}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl border p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="truncate text-xs font-semibold">{chartLabel}</p>
              <div role="group" aria-label={t("range")} className="flex rounded-full bg-surface p-0.5 text-[0.65rem]">
                {(["week", "month"] as const).map((r) => (
                  <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}
                    className={cn("rounded-full px-2.5 py-1 font-semibold", range === r ? "bg-blue text-white" : "text-muted")}>
                    {t(r)}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-28"><Chart data={data[range]} label={chartLabel} /></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border p-3">
              <p className="mb-2 text-xs font-semibold">{t("inventory")}</p>
              <Donut label={t("inventory")} parts={categories.map((c, i) => ({ name: c, value: data.split[i] }))} />
            </div>
            <div className="rounded-xl border p-3">
              <p className="mb-1.5 text-xs font-semibold">{t(`variants.${variant}.list`)}</p>
              <ul className="divide-y text-[0.7rem]">
                {rows.map((row, i) => (
                  <li key={row} className="flex justify-between gap-2 py-1.5">
                    <span className="truncate text-muted">{row}</span>
                    <span className="shrink-0 font-semibold">{data.rows[i]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
