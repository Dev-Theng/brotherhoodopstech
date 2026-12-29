/**
 * Central company information. Edit this file to update the whole website.
 * Leave a value as "" until you have the real one: the site then shows
 * "Coming soon" and sends visitors to the contact form instead of a dead link.
 */
export const company = {
  name: "Brotherhood OpsTech",
  shortName: "OpsTech",
  tagline: "Powering Business Through Technology",
  subtitle: "Operational Software Solutions",
  slogan: "Your Business. Smarter. Stronger. Connected.",
  country: "Cambodia",
  countryCode: "KH",

  contact: {
    // The first entry of each list is the primary one.
    emails: ["brotherhoodopstech@gmail.com", "seaklenglor@gmail.com"],
    phones: ["+855 86 772 562", "+855 12 772 562"],
    telegram: "", // username only, without @
    whatsapp: "", // digits with country code, e.g. "85512345678"
    address: "", // street address; "Cambodia" is shown while empty
  },

  social: {
    facebook: "", // full URL
    linkedin: "", // full URL
  },

  /** Text searched in the embedded Google Map. Use your office address or place name. */
  mapQuery: "Phnom Penh, Cambodia",

  logo: {
    full: { src: "/logos/brotherhood-opstech-logo.png", width: 1088, height: 544 },
    mark: { src: "/logos/brotherhood-opstech-mark.png", width: 1312, height: 1199 },
  },
};
