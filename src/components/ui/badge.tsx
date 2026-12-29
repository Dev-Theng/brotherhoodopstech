import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-blue/20 bg-blue/8 px-3 py-1 text-xs font-semibold text-accent", className)} {...props} />;
}
