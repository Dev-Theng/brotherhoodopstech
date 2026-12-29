import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { solutions as all } from "@/data/solutions";
import { Link } from "@/i18n/navigation";
import type { Solution } from "@/types";
import { cn } from "@/lib/utils";

export function SolutionCards({ solutions = all, numbered = true, className }: { solutions?: Solution[]; numbered?: boolean; className?: string }) {
  const t = useTranslations("solutions.items");
  const common = useTranslations("common");
  return (
    <ul className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {solutions.map(({ slug, key, icon: Icon }, i) => (
        <li key={slug}>
          <Reveal delay={(i % 4) * 0.07} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/50 hover:shadow-lift">
              <div aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full bg-cyan/25 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-navy to-blue text-white transition-transform group-hover:scale-110">
                  <Icon aria-hidden className="size-6" />
                </span>
                {numbered && <span aria-hidden className="text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>}
              </div>
              <h3 className="mt-5 text-lg font-bold">{t(`${key}.name`)}</h3>
              <p className="mt-2 mb-5 text-sm text-muted">{t(`${key}.short`)}</p>
              {/* The stretched link makes the whole card clickable. */}
              <Link href={`/solutions/${slug}`} className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-accent after:absolute after:inset-0">
                {common("learnMore")}
                <span className="sr-only">: {t(`${key}.name`)}</span>
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
