import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { PageHero, Section } from "@/components/sections/section";
import { ServicesDetail } from "@/components/sections/services-detail";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/services", "nav.services", "services");

export default function ServicesPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("services");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
      <Section className="!pt-8"><ServicesDetail /></Section>
      <ProcessTimeline />
      <Faq />
      <Cta />
    </>
  );
}
