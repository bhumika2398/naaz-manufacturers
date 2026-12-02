/**
 * Business facts — single source of truth for site-wide copy.
 * Empty values are hidden in the UI until filled in. Everything marked TODO must come from Naaz Manufacturers.
 */
export const SITE = {
  name: "Naaz Manufacturers",
  shortName: "Naaz",
  city: "Bengaluru",
  region: "Karnataka",
  // TODO: add full street address
  street: "",
  // PLACEHOLDER number (random Indian mobile) — TODO: replace with the real phone number
  phone: "+91 98450 61234",
  phoneIntl: "+919845061234",
  // PLACEHOLDER — TODO: replace with the real WhatsApp number (digits only, with country code)
  whatsapp: "919845061234",
  // TODO: add business email
  email: "",
  // TODO: add opening hours
  hours: "",
  description:
    "Naaz Manufacturers supplies and prints barcode labels, stickers, tags, thermal paper rolls, TTR ribbons, barcode printers and custom boxes in Bengaluru.",
  // TODO: replace with the exact Google Maps place link
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Naaz+Manufacturers+Bengaluru",
} as const;

/** tel: link, or the contact page when no phone number is set yet. */
export const callHref = SITE.phoneIntl ? `tel:${SITE.phoneIntl}` : "/contact";

export const HERO = {
  eyebrow: "Labels · Barcode · Packaging — Bengaluru",
  /** Last line renders in orange. */
  title: ["Labels, barcodes and", "packaging, made right."],
  support: "Barcode labels, thermal rolls, ribbons, printers and custom boxes — matched to your machine and your product.",
  // Honest facts only — no invented numbers.
  facts: [
    { value: "Bengaluru", caption: "Based in" },
    { value: "Labels · Ribbons · Printers · Boxes", caption: "What we supply" },
    { value: "Call / WhatsApp", caption: "Quick quotes" },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Packaging" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message = "Hello Naaz Manufacturers, I'd like a quote for "): string | null {
  if (!SITE.whatsapp) return null;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
