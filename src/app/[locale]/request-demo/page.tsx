import { getTranslations, setRequestLocale } from "next-intl/server";
import { DemoForm } from "@/components/forms/demo-form";
import { PageHero, Section } from "@/components/sections/section";
import { Card } from "@/components/ui/card";
import { getSolution } from "@/data/solutions";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ solution?: string | string[] }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/request-demo", "demoPage.title", "demo");

export default async function RequestDemoPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { solution } = await searchParams;
  const selected = typeof solution === "string" ? (getSolution(solution)?.slug ?? "") : "";
  const t = await getTranslations("demoPage");
  return (
    <>
      <PageHero title={t("title")} text={t("text")} />
      <Section className="!pt-8"><Card className="mx-auto max-w-3xl sm:p-10"><DemoForm key={selected} defaultSolution={selected} /></Card></Section>
    </>
  );
}
