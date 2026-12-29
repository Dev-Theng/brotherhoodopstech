"use client";

import { Plus } from "lucide-react";
import { Accordion as Primitive } from "radix-ui";

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Primitive.Root type="single" collapsible className="space-y-3">
      {items.map((item, i) => (
        <Primitive.Item key={item.q} value={String(i)} className="rounded-2xl border bg-card shadow-soft data-[state=open]:border-blue/40">
          <Primitive.Header>
            <Primitive.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
              {item.q}
              <Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-data-[state=open]:rotate-45" />
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 text-muted">{item.a}</p>
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
