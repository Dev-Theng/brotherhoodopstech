import { useTranslations } from "next-intl";
import { FacebookIcon, LinkedInIcon, TelegramIcon, WhatsAppIcon } from "@/components/ui/brand-icons";
import { Link } from "@/i18n/navigation";
import { links } from "@/lib/contact";

const items = [
  { name: "Facebook", href: links.facebook, Icon: FacebookIcon },
  { name: "Telegram", href: links.telegram, Icon: TelegramIcon },
  { name: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
  { name: "WhatsApp", href: links.whatsapp, Icon: WhatsAppIcon },
];

/** Until a profile is configured its icon leads to the contact page. */
export function SocialLinks() {
  const t = useTranslations("common");
  const style = "grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15";
  return (
    <ul className="flex gap-2">
      {items.map(({ name, href, Icon }) => (
        <li key={name}>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className={style}><Icon className="size-4" /></a>
          ) : (
            <Link href="/contact" aria-label={`${name} (${t("comingSoon")})`} title={`${name}: ${t("comingSoon")}`} className={style}><Icon className="size-4" /></Link>
          )}
        </li>
      ))}
    </ul>
  );
}
