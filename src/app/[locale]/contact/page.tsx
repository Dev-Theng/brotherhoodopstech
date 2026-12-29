import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactList } from "@/components/layout/contact-list";
import { PageHero, Section } from "@/components/sections/section";
import { Card } from "@/components/ui/card";
import { company } from "@/config/company";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/contact", "nav.contact", "contact");

export default function ContactPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("contactPage");
  const map = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&hl=${locale}&output=embed`;
  return (
    <>
      <PageHero title={t("title")} text={t("text")} />
      <Section className="!pt-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Card className="sm:p-10"><ContactForm /></Card>
          <div className="space-y-6">
            <Card>
              <h2 className="mb-3 text-xl font-bold">{t("info")}</h2>
              <ContactList />
            </Card>
            <Card className="overflow-hidden p-0">
              <h2 className="sr-only">{t("map")}</h2>
              <iframe src={map} title={t("mapTitle", { place: company.mapQuery })} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-80 w-full border-0" />
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
