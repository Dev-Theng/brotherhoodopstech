import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { company } from "@/config/company";
import { mainNav } from "@/config/site";
import { services } from "@/data/content";
import { solutions } from "@/data/solutions";
import { Link } from "@/i18n/navigation";
import { ContactList } from "./contact-list";
import { CopyrightYear } from "./copyright-year";
import { SocialLinks } from "./social-links";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-white">{title}</h2>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const serviceNames = useTranslations("services.items");
  const solutionNames = useTranslations("solutions.items");
  const link = "hover:text-white hover:underline";

  return (
    <footer className="bg-ink text-[#a9bbdc] dark:border-t dark:bg-[#040e20]">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold text-white">
            <Image src={company.logo.mark.src} width={company.logo.mark.width} height={company.logo.mark.height} alt="" sizes="48px" className="h-10 w-auto" />
            {company.name}
          </Link>
          <p className="mt-4 text-sm">{t("about")}</p>
          <div className="mt-6"><SocialLinks /></div>
        </div>
        <Column title={t("quick")}>
          {[...mainNav.filter((n) => n.key !== "solutions"), { key: "demo", href: "/request-demo" }].map((n) => (
            <li key={n.key}><Link href={n.href} className={link}>{nav(n.key)}</Link></li>
          ))}
        </Column>
        <Column title={t("services")}>
          {services.map((s) => <li key={s.key}><Link href={`/services#${s.key}`} className={link}>{serviceNames(`${s.key}.title`)}</Link></li>)}
        </Column>
        <Column title={t("solutions")}>
          {solutions.map((s) => <li key={s.slug}><Link href={`/solutions/${s.slug}`} className={link}>{solutionNames(`${s.key}.name`)}</Link></li>)}
        </Column>
        <div>
          <h2 className="mb-4 text-sm font-bold text-white">{t("contact")}</h2>
          <ContactList className="text-sm" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 pb-24 text-sm sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6">
          <p>© <CopyrightYear /> {company.name}. {t("rights")}</p>
          <p className="flex gap-5">
            <Link href="/privacy-policy" className={link}>{t("privacy")}</Link>
            <Link href="/terms" className={link}>{t("terms")}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
