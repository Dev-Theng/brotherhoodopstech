"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { DemoButton } from "@/components/forms/demo-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mainNav } from "@/config/site";
import { solutions } from "@/data/solutions";
import { useScrolled } from "@/hooks/use-scrolled";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { MegaMenu } from "./mega-menu";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const t = useTranslations("nav");
  const items = useTranslations("solutions.items");
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <header className={cn("sticky top-0 z-40 border-b transition-colors", scrolled ? "glass shadow-soft" : "border-transparent bg-background")}>
      <div className="mx-auto flex h-18 w-full max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label={t("main")} className="hidden items-center xl:flex">
          {mainNav.map((item) =>
            item.key === "solutions" ? (
              <MegaMenu key={item.key} active={isActive(item.href)} />
            ) : (
              <Link key={item.key} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}
                className={cn("rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap hover:bg-blue/10", isActive(item.href) && "text-accent")}>
                {t(item.key)}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <ThemeToggle />
          <DemoButton size="sm" className="hidden md:inline-flex">{t("demo")}</DemoButton>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label={t("menu")}><Menu className="!size-6" /></Button>
            </DialogTrigger>
            <DialogContent closeLabel={t("close")} className="top-0 right-0 left-auto h-dvh max-h-dvh w-full max-w-sm translate-x-0 translate-y-0 rounded-none sm:rounded-l-3xl">
              <DialogTitle className="sr-only">{t("main")}</DialogTitle>
              <DialogDescription className="sr-only">{t("megaText")}</DialogDescription>
              <Logo />
              <nav aria-label={t("main")} className="mt-6">
                <ul className="space-y-1">
                  {mainNav.map((item) => (
                    <li key={item.key}>
                      <Link href={item.href} onClick={close} aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn("block rounded-xl px-3 py-2.5 font-semibold hover:bg-blue/10", isActive(item.href) && "bg-blue/10 text-accent")}>
                        {t(item.key)}
                      </Link>
                      {item.key === "solutions" && (
                        <ul className="mt-1 mb-2 ml-3 border-l pl-2">
                          {solutions.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/solutions/${s.slug}`} onClick={close} className="block rounded-lg px-3 py-1.5 text-sm text-muted hover:text-foreground">
                                {items(`${s.key}.name`)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-6 space-y-4">
                <LanguageSwitcherRow />
                <DemoButton className="w-full" onOpen={close}>{t("demo")}</DemoButton>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

function LanguageSwitcherRow() {
  return <div className="flex sm:hidden"><LanguageSwitcher /></div>;
}
