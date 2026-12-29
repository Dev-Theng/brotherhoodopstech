import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { company } from "@/config/company";
import { links, mailHref, telHref } from "@/lib/contact";

export function ContactList({ className }: { className?: string }) {
  const t = useTranslations("common");
  const { emails, phones, telegram, address } = company.contact;
  const rows = [
    ...emails.map((value) => ({ Icon: Mail, label: t("email"), value, href: mailHref(value) })),
    ...phones.map((value) => ({ Icon: Phone, label: t("phone"), value, href: telHref(value) })),
    { Icon: Send, label: "Telegram", value: telegram && `@${telegram}`, href: links.telegram },
    { Icon: MapPin, label: null, value: address || t("country"), href: null },
  ];
  return (
    <ul className={className}>
      {rows.map(({ Icon, label, value, href }, i) => (
        <li key={i} className="flex items-start gap-3 py-1.5">
          <Icon aria-hidden className="mt-1 size-4 shrink-0 text-cyan" />
          <span className="min-w-0 break-words">
            {href ? <a href={href} className="hover:underline">{value}</a> : value || `${label}: ${t("comingSoon")}`}
          </span>
        </li>
      ))}
    </ul>
  );
}
