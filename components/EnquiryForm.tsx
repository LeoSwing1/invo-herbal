"use client";

import { useState } from "react";
import { catalogueLive } from "@/lib/site";
import { products } from "@/lib/products";

type FormState = "idle" | "sending" | "success" | "error";

export default function EnquiryForm({ initialProduct = "Not sure yet", initialSize = "" }: { initialProduct?: string; initialSize?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your enquiry.");
      setState("success");
      setMessage("Thank you. Your enquiry has been sent to the Ivno team.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Full name<input required name="name" minLength={2} maxLength={100} placeholder="Your name" autoComplete="name" /></label>
        <label>Mobile number<input required name="phone" type="tel" minLength={7} maxLength={20} placeholder="Your phone number" autoComplete="tel" /></label>
      </div>
      <div className="form-row">
        <label>Email address <em>Optional</em><input name="email" type="email" maxLength={160} placeholder="you@example.com" autoComplete="email" /></label>
        <label>Enquiry type<select name="type" defaultValue="Individual enquiry"><option>Individual enquiry</option><option>Wholesale enquiry</option><option>Distribution enquiry</option></select></label>
      </div>
      <label>Product of interest<select name="product" defaultValue={catalogueLive && products.some(p => p.name === initialProduct) ? initialProduct : "Not sure yet"}><option>Not sure yet</option>{catalogueLive && products.map((product) => <option key={product.slug}>{product.name}</option>)}</select></label>
      <label>Your message<textarea name="message" defaultValue={catalogueLive && initialSize ? `Interested in pack size: ${initialSize}` : ""} rows={4} maxLength={3000} placeholder="Tell us what you are looking for..." /></label>
      <label className="form-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button button-dark" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"} <span>↗</span></button>
      {message && <p className={`form-note ${state === "error" ? "form-error" : ""}`} role="status">{message}</p>}
      <p className="form-privacy">Your details will only be used to respond to this enquiry.</p>
    </form>
  );
}
