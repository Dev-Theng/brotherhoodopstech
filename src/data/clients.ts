export type Client = {
  name: string;
  /** File in public/images/clients/, e.g. "/images/clients/acme.png". Without it the name is shown. */
  logo?: string;
  /** The client's website. */
  url?: string;
};

/**
 * Real clients only, and only with their permission to show their name or logo.
 * The "Trusted by" section on the home page stays hidden while this list is empty.
 */
export const clients: Client[] = [
  // { name: "Company name", logo: "/images/clients/company.png", url: "https://company.com" },
];
