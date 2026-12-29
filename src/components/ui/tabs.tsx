"use client";

import { Tabs as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Tabs = Primitive.Root;
export const TabsContent = Primitive.Content;

export function TabsList({ className, ...props }: ComponentProps<typeof Primitive.List>) {
  return <Primitive.List className={cn("flex max-w-full gap-1 overflow-x-auto rounded-full border bg-card p-1.5 shadow-soft", className)} {...props} />;
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-foreground data-[state=active]:bg-blue data-[state=active]:text-white", className)}
      {...props}
    />
  );
}
