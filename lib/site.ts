export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ivno.in",
  name: "Ivno Herbal Cosmetics",
  tagline: "Connecting to nature.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "", // Configure separately if WhatsApp orders should use this number.
  email: "care@ivno.in",
  phone: "9837821276",
  phoneDial: "+919837821276",
  instagramUrl: "",
};

export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export const catalogueLive = process.env.NEXT_PUBLIC_CATALOGUE_LIVE === "true";
