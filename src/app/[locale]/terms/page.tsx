import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "terms" });
  return pageMetadata({ locale, path: "/terms", title: t("title"), description: t("sections.0.p") });
}

export default function TermsPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  return <LegalPage namespace="terms" />;
}
