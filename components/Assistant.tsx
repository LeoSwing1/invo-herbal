"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, X, Phone, Send } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

type Node = { reply: string; links?: { label: string; href: string }[]; options?: string[] };

/** A guided assistant, not an AI chatbot: scripted answers with a human hand-off. */
const tree: Record<string, Node> = {
  start: {
    reply: `Namaste! I can help you find a product, check delivery, or get pricing. What would you like?`,
    options: ["Browse products", "Shipping & delivery", "Pricing / bulk order", "How to use", "Talk to a person"],
  },
  "Browse products": {
    reply: "We make herbal powders for hair and skin. Pick a category to see the full range with ingredients and directions.",
    links: [
      { label: "Hair care", href: "/products?category=Hair%20Care" },
      { label: "Skin care", href: "/products?category=Skin%20Care" },
      { label: "Herbal blends", href: "/products?category=Herbal%20Blends" },
    ],
    options: ["Shipping & delivery", "Pricing / bulk order", "Talk to a person"],
  },
  "Shipping & delivery": {
    reply: `${siteConfig.shippingNote} Share your city and order size and we'll confirm delivery time and charges for you.`,
    options: ["Pricing / bulk order", "Talk to a person", "Browse products"],
  },
  "Pricing / bulk order": {
    reply: "We handle retail, wholesale and distribution enquiries. Send us the product and quantity and our team will share a quote.",
    links: [{ label: "Open the quote form", href: "/contact" }],
    options: ["Talk to a person", "Browse products"],
  },
  "How to use": {
    reply: "Every product page lists the full ingredients and step-by-step directions. We always recommend a patch test before first use.",
    links: [{ label: "See all products", href: "/products" }],
    options: ["Browse products", "Talk to a person"],
  },
  "Talk to a person": {
    reply: `Our team is on ${siteConfig.phone}. Call us, or message on WhatsApp and we'll reply as soon as we can.`,
    options: ["Browse products", "Shipping & delivery"],
  },
};

type Turn = { from: "bot" | "user"; text: string; links?: Node["links"] };

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([{ from: "bot", text: tree.start.reply }]);
  const [options, setOptions] = useState<string[]>(tree.start.options ?? []);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, open]);

  function choose(label: string) {
    const node = tree[label];
    if (!node) return;
    setTurns((previous) => [...previous, { from: "user", text: label }, { from: "bot", text: node.reply, links: node.links }]);
    setOptions(node.options ?? []);
  }

  const wa = whatsappLink("Hello Ivno, I have a question about your products.");

  return (
    <>
      <button className={`assistant-launcher${open ? " is-open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close assistant" : "Open assistant"}>
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      {open && (
        <section className="assistant" role="dialog" aria-label="Ivno assistant">
          <header className="assistant-head">
            <div>
              <strong>Ivno Assistant</strong>
              <span>Quick answers · human hand-off anytime</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close"><X size={17} /></button>
          </header>

          <div className="assistant-log" ref={logRef}>
            {turns.map((turn, index) => (
              <div key={index} className={`assistant-turn assistant-${turn.from}`}>
                <p>{turn.text}</p>
                {turn.links && (
                  <div className="assistant-links">
                    {turn.links.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="assistant-options">
            {options.map((option) => (
              <button key={option} onClick={() => choose(option)}>{option}</button>
            ))}
          </div>

          <footer className="assistant-foot">
            <a href={`tel:${siteConfig.phoneDial}`}><Phone size={15} /> Call</a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer"><Send size={15} /> WhatsApp</a>}
          </footer>
        </section>
      )}
    </>
  );
}
