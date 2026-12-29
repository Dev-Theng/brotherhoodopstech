import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { services } from "@/data/content";
import { Link } from "@/i18n/navigation";

export function ServicesGrid() {
  const t = useTranslations("services");
  const common = useTranslations("common");
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ key, icon: Icon }, i) => (
        <li key={key} id={key}>
          <Reveal delay={(i % 3) * 0.07} className="h-full">
            <article className="flex h-full gap-4 rounded-3xl border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-blue/50 hover:shadow-lift">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blue/10 text-accent"><Icon aria-hidden className="size-5" /></span>
              <div>
                <h3 className="font-bold">{t(`items.${key}.title`)}</h3>
                <p className="mt-1.5 text-sm text-muted">{t(`items.${key}.desc`)}</p>
                <Link href={`/services#${key}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">
                  {common("learnMore")}<span className="sr-only">: {t(`items.${key}.title`)}</span> <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
