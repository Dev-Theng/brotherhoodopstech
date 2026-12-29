import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { AboutMore } from "@/components/sections/about-more";
import { Cta } from "@/components/sections/cta";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { WhyUs } from "@/components/sections/why-us";
import { staticMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => staticMetadata(params, "/about", "nav.about", "about");

export default function AboutPage({ params }: Props) {
  setRequestLocale(use(params).locale);
  return (
    <>
      <About headingAs="h1" />
      <AboutMore />
      <WhyUs />
      <ProcessTimeline />
      <Cta />
    </>
  );
}
