import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoadingSplash from "@/components/LoadingSplash";
import GrainOverlay from "@/components/GrainOverlay";
import Assistant from "@/components/Assistant";
import HotlineBar from "@/components/HotlineBar";
import ScrollProgress from "@/components/ScrollProgress";
import { OrganizationSchema } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site";

const description =
  "Ivno Herbal Cosmetics offers herbal powders and personal-care essentials inspired by traditional botanical ingredients — Amla, Reetha, Shikakai, Ubtan, Multani Mitti and more. Pan-India enquiries welcome.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Ivno Herbal Cosmetics | Botanical Personal Care",
    template: "%s | Ivno Herbal Cosmetics",
  },
  description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  keywords: [
    "herbal cosmetics", "ayurvedic personal care", "amla powder", "reetha powder",
    "shikakai powder", "ubtan", "multani mitti", "bhringraj powder", "indigo powder",
    "herbal hair care", "natural skincare India",
  ],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Ivno Herbal Cosmetics | Botanical Personal Care",
    description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ivno Herbal Cosmetics | Botanical Personal Care",
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Add the Search Console token here once the property is created:
  // verification: { google: "<token>" },
};

// Shows on every full page load. Swap in the sessionStorage guard to make it once-per-session.
const splashFlag = `try{document.documentElement.classList.add('splash-active')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashFlag }} />
        <OrganizationSchema />
      </head>
      <body>
        <LoadingSplash />
        <ScrollProgress />
        <div className="announcement">{siteConfig.taglineCaps} <span>·</span> PAN-INDIA ENQUIRIES WELCOME</div>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Assistant />
        <HotlineBar />
        <GrainOverlay />
      </body>
    </html>
  );
}
