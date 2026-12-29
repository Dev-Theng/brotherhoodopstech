import { useTranslations } from "next-intl";
import { PageHero, Section } from "./section";

export function LegalPage({ namespace }: { namespace: "privacy" | "terms" }) {
  const t = useTranslations(namespace);
  return (
    <>
      <PageHero title={t("title")} text={t("updated")} />
      <Section className="!pt-8">
        <div className="mx-auto max-w-2xl space-y-8">
          {(t.raw("sections") as { h: string; p: string }[]).map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold">{s.h}</h2>
              <p className="mt-2 text-muted">{s.p}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
