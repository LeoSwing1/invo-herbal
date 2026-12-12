"use client";

import { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, MessageCircle } from "lucide-react";
import { products } from "@/lib/products";
import { siteConfig, whatsappLink } from "@/lib/site";

type State = "idle" | "sending" | "sent" | "error";

export default function QuoteDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "Quote request" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(result.error || "We couldn't send that right now.");
        setState("error");
        return;
      }
      setState("sent");
      form.reset();
    } catch {
      setError("Network problem. Please try WhatsApp instead.");
      setState("error");
    }
  }

  const wa = whatsappLink("Hello Ivno, I would like a price quote. Product: ");

  return (
    <dialog className="quote-dialog" ref={ref} onClose={onClose} aria-label="Request a quote">
      <button className="quote-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
      <p className="eyebrow">PRICING ENQUIRY</p>
      <h2>Get a quote</h2>
      <p className="quote-lede">Tell us what you need and we&apos;ll send pricing, pack sizes and availability. Retail, bulk and distribution all welcome.</p>

      {state === "sent" ? (
        <div className="quote-done">
          <p><strong>Thank you — your request has reached us.</strong></p>
          <p>Our team will respond with pricing shortly. For a faster reply, message us on WhatsApp.</p>
          {wa && <a className="button button-dark" href={wa} target="_blank" rel="noopener noreferrer"><span>Continue on WhatsApp</span> <MessageCircle size={16} /></a>}
        </div>
      ) : (
        <form className="quote-form" onSubmit={submit}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="form-honeypot" aria-hidden="true" />
          <label>Name<input name="name" required minLength={2} maxLength={100} placeholder="Your name" /></label>
          <label>Phone<input name="phone" required type="tel" placeholder="10-digit mobile number" /></label>
          <label>Email <span>optional</span><input name="email" type="email" placeholder="you@example.com" /></label>
          <label>Product
            <select name="product" defaultValue="Not sure yet">
              <option>Not sure yet</option>
              {products.map((product) => <option key={product.slug}>{product.name}</option>)}
            </select>
          </label>
          <label>Quantity needed<input name="quantity" maxLength={60} placeholder="e.g. 50 kg, 200 packs, trial order" /></label>
          <label>City<input name="city" maxLength={80} placeholder="Delivery city" /></label>
          <label className="quote-wide">Message <span>optional</span><textarea name="message" rows={3} maxLength={3000} placeholder="Anything else we should know" /></label>
          {error && <p className="quote-error">{error}</p>}
          <div className="quote-actions">
            <button className="button button-dark" type="submit" disabled={state === "sending"}>
              <span>{state === "sending" ? "Sending…" : "Request quote"}</span> <ArrowUpRight size={16} />
            </button>
            {wa && <a className="under-link" href={wa} target="_blank" rel="noopener noreferrer">Or ask on WhatsApp <span>→</span></a>}
          </div>
          <p className="quote-ship">{siteConfig.shippingNote}</p>
        </form>
      )}
    </dialog>
  );
}
