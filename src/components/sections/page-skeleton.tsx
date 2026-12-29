"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";

export function PageSkeleton() {
  const t = useTranslations("common");
  return (
    <div role="status" className="container-page py-20">
      <span className="sr-only">{t("loading")}</span>
      <Skeleton className="mx-auto h-10 w-2/3 max-w-lg" />
      <Skeleton className="mx-auto mt-4 h-5 w-1/2 max-w-md" />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-56" />)}
      </div>
    </div>
  );
}
