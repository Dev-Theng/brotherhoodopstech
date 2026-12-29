import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { FeaturedSoftware } from "@/components/sections/featured-software";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { SolutionCards } from "@/components/sections/solutions-grid";
import { TrustedClients } from "@/components/sections/trusted-clients";
import { WhyUs } from "@/components/sections/why-us";

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const s = useTranslations("solutions");
  const services = useTranslations("services");
  const portfolio = useTranslations("portfolio");

  return (
    <>
      <Hero />
      <TrustedClients />
      <Section id="solutions">
        <SectionHeading eyebrow={s("eyebrow")} title={s("title")} text={s("text")} />
        <SolutionCards />
      </Section>
      <About />
      <Section id="services" className="bg-surface">
        <SectionHeading eyebrow={services("eyebrow")} title={services("title")} text={services("text")} />
        <ServicesGrid />
      </Section>
      <FeaturedSoftware />
      <WhyUs />
      <ProcessTimeline />
      <Section id="portfolio">
        <SectionHeading eyebrow={portfolio("eyebrow")} title={portfolio("title")} />
        <Portfolio />
      </Section>
      <Faq />
      <Cta />
    </>
  );
}
