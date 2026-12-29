const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const mainNav = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "solutions", href: "/solutions" },
  { key: "portfolio", href: "/portfolio" },
  { key: "insights", href: "/insights" },
  { key: "contact", href: "/contact" },
] as const;
