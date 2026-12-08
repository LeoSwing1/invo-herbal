export const siteConfig = {
  name: "Ivno Herbal Cosmetics",
  tagline: "Connecting to nature.",
  whatsappNumber: "", // Configure separately if WhatsApp orders should use this number.
  email: "care@ivno.in",
  phone: "9837821276",
  phoneDial: "+919837821276",
  instagramUrl: "",
};

export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
}
