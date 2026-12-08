import type { Metadata } from "next";
import Link from "next/link";
import { catalogueLive } from "@/lib/site";
import ProductExplorer from "@/components/ProductExplorer";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore the Ivno Herbal Cosmetics collection of botanical hair-care and skincare powders.",
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <>
    <section className="page-hero"><div className="container"><p className="eyebrow">THE IVNO COLLECTION</p><h1>Find your everyday <i>essential.</i></h1><p>Explore our growing range of herbal powders and personal-care favourites.</p></div></section>
    <section className="container listing-section">{catalogueLive ? <ProductExplorer initialCategory={category} /> : <div className="launch-panel"><p className="eyebrow">PRE-LAUNCH COLLECTION</p><h2>Good things take root.</h2><p>Our catalogue is being prepared. Contact us for product or wholesale enquiries.</p><Link className="button button-dark" href="/contact">Contact IVNO</Link></div>}</section>
  </>;
}
