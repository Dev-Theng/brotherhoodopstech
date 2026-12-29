import { ArrowRight } from "lucide-react";
import { use } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/sections/cta";
import { PageHero, Section } from "@/components/sections/section";
import { articles } from "@/data/content";
import { Link } from "@/i18n/navigation";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/insights", "nav.insights", "insights");

export default function InsightsPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("insights");
  const format = useFormatter();
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} />
      <Section className="!pt-8">
        <ul className="grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <article className="group relative flex h-full flex-col rounded-3xl border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
                <p className="text-xs font-semibold text-muted">
                  <time dateTime={a.date}>{format.dateTime(new Date(a.date), { dateStyle: "medium" })}</time> · {t("minutes", { count: a.minutes })}
                </p>
                <h2 className="mt-3 text-xl font-bold">{t(`items.${a.key}.title`)}</h2>
                <p className="mt-3 mb-6 text-muted">{t(`items.${a.key}.excerpt`)}</p>
                <Link href={`/insights/${a.slug}`} className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-accent after:absolute after:inset-0">
                  {t("read")}<span className="sr-only">: {t(`items.${a.key}.title`)}</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Section>
      <Cta />
    </>
  );
}
