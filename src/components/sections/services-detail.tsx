import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/data/content";
import { Link } from "@/i18n/navigation";

export function ServicesDetail() {
  const t = useTranslations("services");
  return (
    <ul className="space-y-6">
      {services.map(({ key, icon: Icon }) => (
        <li key={key} id={key}>
          <Reveal>
            <article className="grid gap-8 rounded-3xl border bg-card p-6 shadow-soft sm:p-9 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-navy to-blue text-white"><Icon aria-hidden className="size-6" /></span>
                <h2 className="mt-4 text-2xl font-extrabold">{t(`items.${key}.title`)}</h2>
                <p className="mt-2 font-semibold">{t(`items.${key}.desc`)}</p>
                <p className="mt-3 text-muted">{t(`items.${key}.details`)}</p>
                <Button asChild variant="outline" size="sm" className="mt-6">
                  <Link href="/contact">{t("enquire")}<span className="sr-only">: {t(`items.${key}.title`)}</span></Link>
                </Button>
              </div>
              <div className="rounded-2xl bg-surface p-6">
                <h3 className="font-bold">{t("includes")}</h3>
                <ul className="mt-4 space-y-3">
                  {(t.raw(`items.${key}.includes`) as string[]).map((item) => (
                    <li key={item} className="flex items-start gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
