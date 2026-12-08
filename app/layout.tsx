import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoadingSplash from "@/components/LoadingSplash";
import { siteConfig } from "@/lib/site";
export const metadata: Metadata = {metadataBase: new URL(siteConfig.url),title:{default:"Ivno Herbal Cosmetics | Botanical Personal Care",template:"%s | Ivno Herbal Cosmetics"},description:"Discover the Ivno Herbal Cosmetics product range, inspired by traditional botanical ingredients and everyday personal-care rituals.",openGraph:{title:siteConfig.name,description:siteConfig.tagline,type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><LoadingSplash/><div className="announcement">A thoughtful approach to everyday care <span>·</span> Pan-India enquiries welcome</div><Header/><main id="main-content">{children}</main><Footer/><WhatsAppButton/></body></html>}
