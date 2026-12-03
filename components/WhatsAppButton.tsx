import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";
export default function WhatsAppButton(){const href=whatsappLink(`Hello ${siteConfig.name}, I would like to know more about your products.`); if(!href)return null; return <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat with Invo on WhatsApp"><MessageCircle size={21}/><span>Chat with us</span></a>}
