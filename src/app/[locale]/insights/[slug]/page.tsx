import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Cta } from "@/components/sections/cta";
import { PageHero, Section } from "@/components/sections/section";
import { articles } from "@/data/content";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  const t = await getTranslations({ locale, namespace: `insights.items.${article.key}` });
  return pageMetadata({ locale, path: `/insights/${slug}`, title: t("title"), description: t("excerpt") });
}

export default function ArticlePage({ params }: Props) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const t = useTranslations("insights");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t(`items.${article.key}.title`)} text={t(`items.${article.key}.excerpt`)} />
      <Section className="!pt-8">
        <article className="mx-auto max-w-2xl space-y-5 text-lg">
          {(t.raw(`items.${article.key}.body`) as string[]).map((p) => <p key={p}>{p}</p>)}
          <p className="pt-6 text-base">
            <Link href="/insights" className="inline-flex items-center gap-1.5 font-bold text-accent hover:underline">
              <ArrowLeft aria-hidden className="size-4" /> {t("back")}
            </Link>
          </p>
        </article>
      </Section>
      <Cta />
    </>
  );
}
