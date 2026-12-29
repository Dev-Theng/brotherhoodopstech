"use client";

import { CircleCheck, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { DashboardMock } from "@/components/dashboard/dashboard-mock";
import { DemoButton } from "@/components/forms/demo-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { featuredTabs } from "@/data/content";
import { SectionHeading, Section } from "./section";

export function FeaturedSoftware() {
  const t = useTranslations("featured");
  const common = useTranslations("common");
  const [tab, setTab] = useState(featuredTabs[0].key);
  return (
    <Section id="software" className="bg-surface">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
      <Tabs value={tab} onValueChange={setTab}>
        <div className="flex justify-center">
          <TabsList aria-label={t("tabsLabel")}>
            {featuredTabs.map((f) => <TabsTrigger key={f.key} value={f.key}>{t(`tabs.${f.key}.name`)}</TabsTrigger>)}
          </TabsList>
        </div>
        {featuredTabs.map((f) => (
          <TabsContent key={f.key} value={f.key} className="mt-10 grid animate-in items-center gap-10 duration-300 fade-in-0 lg:grid-cols-[1.4fr_1fr]">
            <DashboardMock variant={f.dashboard} className="min-w-0" />
            <div>
              <h3 className="text-2xl font-extrabold">{t(`tabs.${f.key}.name`)}</h3>
              {([["keyFeatures", "features", CircleCheck], ["benefits", "benefits", TrendingUp]] as const).map(([title, list, Icon]) => (
                <div key={list} className="mt-6">
                  <h4 className="font-bold">{common(title)}</h4>
                  <ul className="mt-3 space-y-2">
                    {(t.raw(`tabs.${f.key}.${list}`) as string[]).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-muted"><Icon aria-hidden className="mt-1 size-4 shrink-0 text-accent" />{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <DemoButton solution={f.solution} className="mt-8">{common("requestDemo")}</DemoButton>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
