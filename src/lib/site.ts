// Verified business details. Add nothing here that the business has not confirmed.
export const SITE = {
  name: "Sethi Study Circle",
  tagline: "English language training & overseas education guidance",
  phoneDisplay: "+91 98765 33888",
  phoneHref: "tel:+919876533888",
  whatsappNumber: "919876533888",
  addressLines: [
    "158-L, Near Suman Hospital Road",
    "Pritm Nagar, Model Town",
    "Ludhiana, Punjab 141002, India",
  ],
  locality: "Model Town, Ludhiana",
} as const;

export const FULL_ADDRESS = SITE.addressLines.join(", ");

const MAP_QUERY = encodeURIComponent(`${SITE.name}, 158-L, Model Town, Ludhiana, Punjab 141002`);
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function whatsappUrl(message = `Hello ${SITE.name}, I would like to know more about your courses.`) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact" },
] as const;
