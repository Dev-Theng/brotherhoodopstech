import { useTranslations } from "next-intl";
import { FaqAccordion } from "@/components/ui/accordion";
import { faqKeys } from "@/data/content";
import { JsonLd, faqJsonLd } from "@/lib/json-ld";
import { Section, SectionHeading } from "./section";

export function Faq() {
  const t = useTranslations("faq");
  const items = faqKeys.map((k) => ({ q: t(`items.${k}.q`), a: t(`items.${k}.a`) }));
  return (
    <Section id="faq" className="bg-surface">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
      <div className="mx-auto max-w-3xl"><FaqAccordion items={items} /></div>
      <JsonLd data={faqJsonLd(items)} />
    </Section>
  );
}
