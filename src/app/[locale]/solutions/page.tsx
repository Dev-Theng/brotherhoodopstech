import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/sections/cta";
import { FeaturedSoftware } from "@/components/sections/featured-software";
import { PageHero, Section } from "@/components/sections/section";
import { SolutionCards } from "@/components/sections/solutions-grid";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/solutions", "nav.solutions", "solutions");

export default function SolutionsPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("solutions");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
      <Section className="!pt-8"><h2 className="sr-only">{t("eyebrow")}</h2><SolutionCards /></Section>
      <FeaturedSoftware />
      <Cta />
    </>
  );
}
