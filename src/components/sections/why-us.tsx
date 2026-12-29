import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { reasons } from "@/data/content";
import { SectionHeading } from "./section";

export function WhyUs() {
  const t = useTranslations("why");
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-ink via-navy to-[#04397f] py-20 text-white sm:py-28 [--accent-text:#55c8ff]">
      <div aria-hidden className="tech-grid absolute inset-0 -z-10 opacity-80" />
      <div className="container-page">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ key, icon: Icon }, i) => (
            <li key={key}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <div className="h-full rounded-3xl border border-white/15 bg-white/6 p-6 backdrop-blur transition-colors hover:bg-white/12">
                  <Icon aria-hidden className="size-7 text-cyan" />
                  <h3 className="mt-4 font-bold">{t(`items.${key}.title`)}</h3>
                  <p className="mt-1.5 text-sm text-white/75">{t(`items.${key}.desc`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
