import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  const nav = useTranslations("nav");
  return (
    <section className="relative isolate grid min-h-[70vh] place-items-center overflow-hidden px-5 py-20 text-center">
      <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
      <div>
        <p className="text-gradient text-8xl font-extrabold">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">{t("title")}</h1>
        <p className="mt-3 text-muted">{t("text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/">{t("home")}</Link></Button>
          <Button asChild variant="outline"><Link href="/solutions">{nav("allSolutions")}</Link></Button>
        </div>
      </div>
    </section>
  );
}
