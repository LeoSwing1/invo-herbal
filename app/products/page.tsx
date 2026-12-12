import type { Metadata } from "next";
import ProductExplorer from "@/components/ProductExplorer";
import Sieve from "@/components/Sieve";
import Lines from "@/components/Lines";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the Ivno Herbal Cosmetics collection of botanical hair-care and skincare powders — Amla, Reetha, Shikakai, Bhringraj, Brahmi, Ubtan, Multani Mitti and Indigo.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "The Ivno Herbal Cosmetics Collection",
    description: "Botanical hair-care and skincare powders, with full ingredient and usage details.",
    url: "/products",
  },
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <>
    <section className="page-hero"><Sieve variant="rings" /><div className="container"><p className="eyebrow">THE IVNO COLLECTION</p><h1><Lines onLoad lines={["Find your everyday", <i key="essential">essential.</i>]} /></h1><p>Explore our growing range of herbal powders and personal-care favourites.</p></div></section>
    <section className="container listing-section"><ProductExplorer initialCategory={category} /></section>
  </>;
}
