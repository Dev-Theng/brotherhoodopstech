import { ArrowRight, Bell, Check, PackageSearch, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardMock } from "@/components/dashboard/dashboard-mock";
import { DemoButton } from "@/components/forms/demo-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const notices = [
  { key: "notifySale", Icon: Bell, position: "-top-9 -left-3 lg:-left-8", delay: "0s" },
  { key: "notifyStock", Icon: PackageSearch, position: "top-1/2 -right-3 lg:-right-6", delay: "-2.3s" },
  { key: "notifyReport", Icon: Send, position: "-bottom-5 left-6", delay: "-4.5s" },
] as const;

export function Hero() {
  const t = useTranslations("hero");
  const d = useTranslations("dashboard");

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-surface to-background">
      <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -top-40 -right-20 -z-10 size-[34rem] animate-glow rounded-full bg-cyan/20 blur-3xl" />
      <div aria-hidden className="absolute top-40 -left-40 -z-10 size-[28rem] animate-glow rounded-full bg-blue/15 blur-3xl [animation-delay:-4s]" />

      <div className="container-page grid items-center gap-16 py-16 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="rise-in min-w-0 text-center lg:text-left">
          <Badge>{t("eyebrow")}</Badge>
          <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl xl:text-6xl">
            {t.rich("title", { hl: (c) => <span className="text-gradient">{c}</span> })}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted lg:mx-0">{t("description")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild size="lg">
              <Link href="/solutions">{t("explore")} <ArrowRight aria-hidden /></Link>
            </Button>
            <DemoButton size="lg" variant="outline">{t("demo")}</DemoButton>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted lg:justify-start">
            {(t.raw("points") as string[]).map((point) => (
              <li key={point} className="flex items-center gap-1.5"><Check aria-hidden className="size-4 text-accent" />{point}</li>
            ))}
          </ul>
        </div>

        <div className="rise-in relative mx-auto w-full max-w-xl min-w-0 [animation-delay:150ms] lg:max-w-none">
          <DashboardMock variant="pos" />
          {notices.map(({ key, Icon, position, delay }) => (
            <p key={key} className={cn("glass pointer-events-none absolute hidden animate-float items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold shadow-lift sm:flex", position)} style={{ animationDelay: delay }}>
              <span className="grid size-7 place-items-center rounded-lg bg-linear-to-br from-blue to-cyan text-white"><Icon aria-hidden className="size-3.5" /></span>
              {d(key)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
