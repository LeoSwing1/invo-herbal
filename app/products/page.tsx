import type { Metadata } from "next";
import ProductExplorer from "@/components/ProductExplorer";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore the Ivno Herbal Cosmetics collection of botanical hair-care and skincare powders.",
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <>
    <section className="page-hero"><div className="container"><p className="eyebrow">THE IVNO COLLECTION</p><h1>Find your everyday <i>essential.</i></h1><p>Explore our growing range of herbal powders and personal-care favourites.</p></div></section>
    <section className="container listing-section"><ProductExplorer initialCategory={category} /></section>
  </>;
}
