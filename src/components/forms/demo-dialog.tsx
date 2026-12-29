"use client";

import { useTranslations } from "next-intl";
import { createContext, useContext, useState, type MouseEvent, type ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Link, usePathname } from "@/i18n/navigation";
import { getSolution } from "@/data/solutions";
import { DemoForm } from "./demo-form";

const DemoContext = createContext<(solution: string) => void>(() => {});

export function DemoProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("demoPage");
  const nav = useTranslations("common");
  const [solution, setSolution] = useState<string | null>(null);
  return (
    <DemoContext.Provider value={setSolution}>
      {children}
      <Dialog open={solution !== null} onOpenChange={(open) => !open && setSolution(null)}>
        <DialogContent closeLabel={nav("close")}>
          <DialogTitle className="pr-10 text-2xl font-extrabold">{t("modalTitle")}</DialogTitle>
          <DialogDescription className="mt-1 mb-6 text-muted">{t("text")}</DialogDescription>
          {solution !== null && <DemoForm defaultSolution={solution} />}
        </DialogContent>
      </Dialog>
    </DemoContext.Provider>
  );
}

/**
 * Opens the demo dialog. It is a real link to /request-demo, so it also works
 * without JavaScript and in a new tab. On a solution page that solution is preselected.
 */
export function DemoButton({
  solution, children, onOpen, ...props
}: Omit<ButtonProps, "asChild"> & { solution?: string; onOpen?: () => void }) {
  const open = useContext(DemoContext);
  const pathname = usePathname();
  const fromPath = pathname.startsWith("/solutions/") ? pathname.split("/")[2] : "";
  const selected = solution ?? getSolution(fromPath)?.slug ?? "";

  function handleClick(e: MouseEvent) {
    if (pathname === "/request-demo" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpen?.();
    open(selected);
  }

  return (
    <Button asChild {...props}>
      <Link href={selected ? `/request-demo?solution=${selected}` : "/request-demo"} onClick={handleClick}>{children}</Link>
    </Button>
  );
}
