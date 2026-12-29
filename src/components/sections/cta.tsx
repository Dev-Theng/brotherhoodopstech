import { useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/reveal";
import { DemoButton } from "@/components/forms/demo-dialog";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function Cta() {
  const t = useTranslations("cta");
  return (
    <section className="py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-navy via-[#0454c9] to-[#0072e6] px-6 py-16 text-center text-white shadow-lift sm:px-12">
            <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
            <div aria-hidden className="absolute -right-10 -bottom-24 -z-10 size-80 animate-glow rounded-full bg-cyan/40 blur-3xl" />
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{t("title")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/90">{t("text")}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="light"><Link href="/contact">{t("talk")}</Link></Button>
              <DemoButton size="lg" variant="glass">{t("demo")}</DemoButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
