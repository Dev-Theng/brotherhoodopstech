import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-center font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-linear-to-r from-[#0057e0] to-[#0066ff] text-white shadow-[0_8px_24px_-8px_rgb(0_102_255/0.6)] hover:-translate-y-0.5 hover:shadow-lift",
        outline: "border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-blue",
        ghost: "text-foreground hover:bg-blue/10",
        light: "bg-white text-navy hover:-translate-y-0.5 hover:bg-[#eaf3ff]",
        glass: "border border-white/30 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20",
        link: "rounded-none text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2 text-sm",
        sm: "min-h-9 px-4 py-1.5 text-sm",
        lg: "min-h-13 px-7 py-3 text-base",
        icon: "size-10",
        inline: "p-0 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
