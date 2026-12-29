import Image from "next/image";
import { useTranslations } from "next-intl";
import { clients } from "@/data/clients";

export function TrustedClients() {
  const t = useTranslations("clients");
  if (clients.length === 0) return null;
  return (
    <section aria-labelledby="clients-title" className="border-y bg-surface py-12">
      <div className="container-page">
        <h2 id="clients-title" className="text-center text-sm font-bold tracking-wide text-muted uppercase">{t("title")}</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {clients.map(({ name, logo, url }) => {
            // Logos sit on white so dark artwork stays visible in dark mode.
            const content = logo ? (
              <Image src={logo} alt={name} width={160} height={64} className="h-full w-full object-contain" />
            ) : (
              <span className="text-center font-bold text-navy">{name}</span>
            );
            const box = "flex h-20 w-44 items-center justify-center rounded-2xl border bg-white p-3 shadow-soft";
            return (
              <li key={name}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className={`${box} transition-transform hover:-translate-y-1`}>{content}</a>
                ) : (
                  <div className={box}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
