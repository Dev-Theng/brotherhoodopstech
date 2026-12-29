import Image from "next/image";
import { company } from "@/config/company";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** The original logo mark, unaltered, next to the company name. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5", className)}>
      <Image src={company.logo.mark.src} width={company.logo.mark.width} height={company.logo.mark.height} alt="" priority sizes="48px" className="h-9 w-auto" />
      <span className="flex flex-col text-[0.95rem] leading-tight font-extrabold tracking-tight min-[360px]:block min-[360px]:whitespace-nowrap sm:text-[1.05rem]">
        Brotherhood <span className="text-accent">OpsTech</span>
      </span>
    </Link>
  );
}
