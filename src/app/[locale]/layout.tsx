import type { Metadata, Viewport } from "next";
import { Kantumruy_Pro, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { DemoProvider } from "@/components/forms/demo-dialog";
import { ExtensionCleanup } from "@/components/layout/extension-cleanup";
import { FloatingActions } from "@/components/layout/floating-actions";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Providers } from "@/components/layout/providers";
import { company } from "@/config/company";
import { siteUrl } from "@/config/site";
import { routing } from "@/i18n/routing";
import { JsonLd, organizationJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const khmer = Kantumruy_Pro({ subsets: ["khmer", "latin"], variable: "--font-khmer", display: "swap" });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#06152d" },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const base = pageMetadata({ locale, title: t("title"), description: t("description") });
  return {
    ...base,
    metadataBase: new URL(siteUrl),
    applicationName: company.name,
    title: { default: t("title"), template: `%s | ${company.name}` },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${jakarta.variable} ${khmer.variable}`} suppressHydrationWarning>
      {/* Extensions (Grammarly, password managers) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <ExtensionCleanup />
        {/* Scroll-reveal content must stay readable without JavaScript. */}
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <NextIntlClientProvider>
          <Providers>
            <DemoProvider>
              <a href="#main" className="sr-only z-50 rounded-full bg-blue px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{t("skip")}</a>
              <Header />
              <main id="main" tabIndex={-1} className="outline-none">{children}</main>
              <Footer />
              <FloatingActions />
            </DemoProvider>
          </Providers>
        </NextIntlClientProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
