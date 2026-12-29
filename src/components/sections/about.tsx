import { Eye, Target } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { Card } from "@/components/ui/card";
import { company } from "@/config/company";
import { values } from "@/data/content";
import { Section } from "./section";

export function About({ headingAs: Tag = "h2" }: { headingAs?: "h1" | "h2" }) {
  const t = useTranslations("about");
  // One level below the section title, so /about has no gap after its h1.
  const Sub = Tag === "h1" ? "h2" : "h3";
  const Item = Tag === "h1" ? "h3" : "h4";
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">{t("eyebrow")}</p>
          <Tag className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{t("title")}</Tag>
          <p className="mt-5 text-lg text-muted">{t("intro")}</p>
          <p className="mt-4 text-muted">{t("intro2")}</p>
          <p className="mt-6 border-l-4 border-blue pl-4 text-lg font-bold">{t("slogan")}</p>
        </Reveal>
        <Reveal delay={0.1}>
          {/* The full logo keeps its own light surface in both themes. */}
          <div className="rounded-4xl border bg-white p-8 shadow-lift sm:p-12">
            <Image src={company.logo.full.src} width={company.logo.full.width} height={company.logo.full.height}
              alt={`${company.name} — ${company.subtitle}`} sizes="(min-width: 1024px) 34rem, 90vw" loading={Tag === "h1" ? "eager" : "lazy"} className="h-auto w-full" />
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {([["mission", Target], ["vision", Eye]] as const).map(([key, Icon], i) => (
          <Reveal key={key} delay={i * 0.1} className="h-full">
            <Card className="h-full">
              <span className="grid size-11 place-items-center rounded-2xl bg-blue/10 text-accent"><Icon aria-hidden className="size-5" /></span>
              <Sub className="mt-4 text-xl font-bold">{t(key)}</Sub>
              <p className="mt-2 text-muted">{t(`${key}Text`)}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Sub className="mt-14 mb-6 text-center text-xl font-bold">{t("valuesTitle")}</Sub>
      <ul className="flex flex-wrap justify-center gap-4">
        {values.map(({ key, icon: Icon }, i) => (
          <li key={key} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(20%-0.8rem)]">
            <Reveal delay={i * 0.06} className="h-full">
              <Card className="h-full p-5 text-center">
                <Icon aria-hidden className="mx-auto size-6 text-accent" />
                <Item className="mt-3 font-bold">{t(`values.${key}.title`)}</Item>
                <p className="mt-1.5 text-sm text-muted">{t(`values.${key}.desc`)}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
