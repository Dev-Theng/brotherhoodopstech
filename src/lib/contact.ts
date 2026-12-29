import { company } from "@/config/company";

const { telegram, whatsapp } = company.contact;

export const mailHref = (email: string) => `mailto:${email}`;
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

/** null means "not configured yet": the UI must not render a dead link. */
export const links = {
  telegram: telegram ? `https://t.me/${telegram}` : null,
  whatsapp: whatsapp ? `https://wa.me/${whatsapp}` : null,
  facebook: company.social.facebook || null,
  linkedin: company.social.linkedin || null,
};
