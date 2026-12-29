import { Building2, CircleCheck, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Reveal } from "@/components/animations/reveal";
import { DashboardMock } from "@/components/dashboard/dashboard-mock";
import { DemoButton } from "@/components/forms/demo-dialog";
import { DemoForm } from "@/components/forms/demo-form";
import { PageHero, Section, SectionHeading } from "@/components/sections/section";
import { SolutionCards } from "@/components/sections/solutions-grid";
import { FaqAccordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { company } from "@/config/company";
import { siteUrl } from "@/config/site";
import { getSolution, solutionSlugs, solutions } from "@/data/solutions";
import { Link } from "@/i18n/navigation";
import { JsonLd, faqJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => solutionSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  const t = await getTranslations({ locale, namespace: `solutions.items.${solution.key}` });
  return pageMetadata({ locale, path: `/solutions/${slug}`, title: t("name"), description: t("short") });
}

export default function SolutionPage({ params }: Props) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const solution = getSolution(slug);
  if (!solution) notFound();

  const t = useTranslations("solutions");
  const item = useTranslations(`solutions.items.${solution.key}`);
  const features = useTranslations("features");
  const common = useTranslations("common");
  const nav = useTranslations("nav");
  const faq = item.raw("faq") as { q: string; a: string }[];
  const steps = item.raw("steps") as { title: string; desc: string }[];
  const modules = item.raw("modules") as { name: string; items: string[] }[];
  const related = solution.related.map((s) => solutions.find((x) => x.slug === s)!);
  const Icon = solution.icon;

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={item("name")} text={item("short")}>
        <DemoButton solution={slug} size="lg">{common("requestDemo")}</DemoButton>
        <Button asChild size="lg" variant="outline"><Link href="/solutions">{nav("allSolutions")}</Link></Button>
      </PageHero>

      <Section className="!py-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-navy to-blue text-white"><Icon aria-hidden className="size-7" /></span>
            <h2 className="mt-5 text-3xl font-extrabold">{t("overview")}</h2>
            <p className="mt-4 text-lg text-muted">{item("overview")}</p>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <h2 className="sr-only">{t("preview")}</h2>
            <DashboardMock variant={solution.dashboard} />
            <p className="mt-3 text-center text-sm text-muted">{t("previewText")}</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title={t("how")} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-3xl border bg-card p-6 shadow-soft">
              <span aria-hidden className="grid size-10 place-items-center rounded-full bg-blue font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
        <h2 className="mt-16 mb-8 text-center text-2xl font-extrabold">{t("modules")}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((module) => (
            <li key={module.name} className="rounded-3xl border bg-surface p-6">
              <h3 className="font-bold text-accent">{module.name}</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
                {module.items.map((entry) => <li key={entry}>{entry}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-surface">
        <SectionHeading title={common("keyFeatures")} text={t("disclaimer")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solution.features.map((key) => (
            <li key={key} className="flex gap-3 rounded-2xl border bg-card p-5 shadow-soft">
              <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <h3 className="font-bold">{features(`${key}.title`)}</h3>
                <p className="mt-1 text-sm text-muted">{features(`${key}.desc`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {([["supported", item.raw("business") as string[], Building2], ["benefits", item.raw("benefits") as string[], TrendingUp]] as const).map(([key, list, ListIcon]) => (
            <Card key={key} className="p-8">
              <h2 className="text-2xl font-extrabold">{key === "supported" ? t("supported") : common("benefits")}</h2>
              <ul className="mt-5 space-y-3">
                {list.map((entry) => (
                  <li key={entry} className="flex items-start gap-3"><ListIcon aria-hidden className="mt-1 size-5 shrink-0 text-accent" />{entry}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading title={t("faq")} />
        <div className="mx-auto max-w-3xl"><FaqAccordion items={faq} /></div>
      </Section>

      <Section id="demo">
        <SectionHeading title={t("formTitle")} text={t("formText")} />
        <Card className="mx-auto max-w-3xl sm:p-10"><DemoForm key={slug} defaultSolution={slug} /></Card>
      </Section>

      <Section className="bg-surface">
        <SectionHeading title={t("related")} />
        <SolutionCards solutions={related} numbered={false} className="lg:grid-cols-3" />
      </Section>

      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item("name"),
          description: item("overview"),
          url: `${siteUrl}/${locale}/solutions/${slug}`,
          areaServed: company.country,
          provider: { "@id": `${siteUrl}/#organization` },
        }}
      />
    </>
  );
}
