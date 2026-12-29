import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { Card } from "@/components/ui/card";
import { solutions } from "@/data/solutions";
import { Link } from "@/i18n/navigation";
import { Section, SectionHeading } from "./section";

/** Longer company content shown only on the About page. */
export function AboutMore() {
  const t = useTranslations("about");
  const items = useTranslations("solutions.items");
  return (
    <>
      <Section className="bg-surface">
        <SectionHeading title={t("storyTitle")} />
        <div className="mx-auto max-w-3xl space-y-5 text-lg text-muted">
          {(t.raw("story") as string[]).map((p) => <p key={p}>{p}</p>)}
        </div>
      </Section>
      <Section>
        <SectionHeading title={t("wayTitle")} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(t.raw("way") as { title: string; desc: string }[]).map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <Card className="h-full">
                  <span aria-hidden className="text-3xl font-extrabold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-bold">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted">{w.desc}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="bg-surface">
        <SectionHeading title={t("helpTitle")} text={t("helpText")} />
        <ul className="grid gap-3 sm:grid-cols-2">
          {solutions.map(({ slug, key, icon: Icon }) => (
            <li key={slug}>
              <Link href={`/solutions/${slug}`} className="group flex h-full items-start gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-blue/50">
                <Icon aria-hidden className="mt-1 size-6 shrink-0 text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{items(`${key}.name`)}</span>
                  <span className="mt-1 block text-sm text-muted">{(items.raw(`${key}.business`) as string[]).join(" · ")}</span>
                </span>
                <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
