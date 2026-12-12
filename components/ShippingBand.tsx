import { Truck, ShieldCheck, Package } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function ShippingBand() {
  return (
    <section className="shipping-band" aria-label="Delivery and ordering">
      <div className="container shipping-grid">
        <div><span><Truck size={18} /></span><div><strong>{siteConfig.shipping}</strong><p>{siteConfig.shippingNote}</p></div></div>
        <div><span><Package size={18} /></span><div><strong>Retail &amp; bulk orders</strong><p>From single packs to wholesale quantities.</p></div></div>
        <div><span><ShieldCheck size={18} /></span><div><strong>Clear product details</strong><p>Full ingredients and directions on every page.</p></div></div>
      </div>
    </section>
  );
}
