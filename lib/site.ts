const fallbackUrl = "https://ivno.in";

export const siteConfig = {
  name: "Ivno Herbal Cosmetics",
  tagline: "Make every day better via nature.",
  taglineCaps: "MAKE EVERY DAY BETTER VIA NATURE",
  url: (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/$/, ""),
  whatsappNumber: "919837821276",
  email: "care@ivno.in",
  phone: "9837821276",
  phoneDial: "+919837821276",
  instagramUrl: "",
  addressLocality: "",
  addressRegion: "",
  postalCode: "",
  country: "IN",
  shipping: "Ships across India",
  shippingNote: "We dispatch to all states and union territories in India.",
  hotlines: [
    { label: "Orders & enquiries", number: "9837821276", dial: "+919837821276" },
  ],
};

export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
