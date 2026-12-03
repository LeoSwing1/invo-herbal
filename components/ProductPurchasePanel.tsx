"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";
import type { Product } from "@/lib/products";

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = product.sizes[selectedIndex];
  const priceText = selected?.price == null ? "Price to be confirmed" : `₹${selected.price}`;
  const message = `Hello ${siteConfig.name}, I am interested in ${product.name} (${selected?.label ?? "pack size to be discussed"}). ${selected?.price == null ? "Please share the price" : `The listed price is ₹${selected.price}.`} Please confirm availability and delivery details.`;
  const href = whatsappLink(message);

  return <>
    <div className="price-placeholder"><strong>{priceText}</strong><span>{selected?.price == null ? "Price will be updated once confirmed by Invo." : "Inclusive/exclusive of applicable taxes to be confirmed."}</span></div>
    <div className="size-block"><h3>Choose pack size</h3><div className="size-options" role="group" aria-label="Choose pack size">
      {product.sizes.map((size, index) => <button key={size.label} type="button" className={selectedIndex === index ? "size-option selected" : "size-option"} onClick={() => setSelectedIndex(index)} aria-pressed={selectedIndex === index}><strong>{size.label}</strong><span>{size.price === null ? "Price pending" : `₹${size.price}`}</span></button>)}
    </div></div>
    {href ? <a className="button button-dark full-button" href={href} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Enquire on WhatsApp</a> : <a className="button button-dark full-button" href={`/contact?product=${encodeURIComponent(product.name)}&size=${encodeURIComponent(selected?.label ?? "")}`}><MessageCircle size={18}/> Enquire about this product</a>}
    <p className="small-note">Selected size: {selected?.label ?? "To be discussed"}. Availability, final price and delivery details will be confirmed by our team.</p>
  </>;
}
