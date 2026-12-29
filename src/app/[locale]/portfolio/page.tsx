import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/sections/cta";
import { Portfolio } from "@/components/sections/portfolio";
import { PageHero, Section } from "@/components/sections/section";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/portfolio", "nav.portfolio", "portfolio");

export default function PortfolioPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("portfolio");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} />
      <Section className="!pt-8"><Portfolio showHeading={false} /></Section>
      <Cta />
    </>
  );
}
