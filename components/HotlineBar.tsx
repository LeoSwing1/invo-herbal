"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import { useState } from "react";
import QuoteDialog from "@/components/QuoteDialog";
import { siteConfig, whatsappLink } from "@/lib/site";

/** Mobile action bar: call, WhatsApp, quote. Hidden on desktop. */
export default function HotlineBar() {
  const [open, setOpen] = useState(false);
  const wa = whatsappLink("Hello Ivno, I would like to know more about your products.");
  return (
    <>
      <nav className="hotline-bar" aria-label="Contact Ivno">
        <a href={`tel:${siteConfig.phoneDial}`}><Phone size={17} /> Call</a>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp</a>}
        <button type="button" onClick={() => setOpen(true)}><FileText size={17} /> Get a quote</button>
      </nav>
      <QuoteDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
