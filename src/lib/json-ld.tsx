import { company } from "@/config/company";
import { siteUrl } from "@/config/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function organizationJsonLd() {
  const { emails, phones, address } = company.contact;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    slogan: company.slogan,
    url: siteUrl,
    logo: `${siteUrl}${company.logo.full.src}`,
    address: { "@type": "PostalAddress", addressCountry: company.countryCode, ...(address && { streetAddress: address }) },
    email: emails[0],
    telephone: phones[0],
    sameAs: Object.values(company.social).filter(Boolean),
  };
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
