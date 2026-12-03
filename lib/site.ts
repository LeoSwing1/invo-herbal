const fallbackUrl = "https://www.ivno.in";

export const siteConfig = {
  name: "Invo Herbal Cosmetics",
  tagline: "Make every day better via nature.",
  taglineCaps: "MAKE EVERY DAY BETTER VIA NATURE",
  url: (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/$/, ""),
  whatsappNumber: "", // Configure separately if WhatsApp orders should use this number.
  email: "care@ivno.in",
  phone: "9837821276",
  phoneDial: "+919837821276",
  instagramUrl: "",
  addressLocality: "",
  addressRegion: "",
  postalCode: "",
  country: "IN",
};

export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
