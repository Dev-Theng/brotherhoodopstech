import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return pageMetadata({ locale, path: "/privacy-policy", title: t("title"), description: t("sections.0.p") });
}

export default function PrivacyPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  return <LegalPage namespace="privacy" />;
}
