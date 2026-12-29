import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

type HeadingProps = { eyebrow?: string; title: string; text?: string; center?: boolean; as?: "h1" | "h2" };

export function SectionHeading({ eyebrow, title, text, center = true, as: Tag = "h2" }: HeadingProps) {
  return (
    <Reveal className={cn("mb-12 max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">{eyebrow}</p>}
      <Tag className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</Tag>
      {text && <p className="mt-4 text-lg text-pretty text-muted">{text}</p>}
    </Reveal>
  );
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-surface to-background pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -top-32 left-1/2 -z-10 h-72 w-2xl max-w-full -translate-x-1/2 rounded-full bg-blue/15 blur-3xl" />
      <div className="container-page rise-in text-center">
        {eyebrow && <p className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">{eyebrow}</p>}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {text && <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-muted">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
