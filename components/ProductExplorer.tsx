"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export default function ProductExplorer({ initialCategory }: { initialCategory?: string }) {
  const startingCategory = categories.includes(initialCategory as (typeof categories)[number]) ? (initialCategory as (typeof categories)[number]) : "All";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>(startingCategory);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery = !normalized || [product.name, product.shortDescription, product.category]
        .some((value) => value.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <div className="catalogue-controls">
        <label className="catalogue-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search products</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection…" />
        </label>
        <div className="catalogue-filters" aria-label="Filter products by category">
          <SlidersHorizontal size={15} aria-hidden="true" />
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item)} aria-pressed={category === item}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="listing-top"><span>{filtered.length} {filtered.length === 1 ? "product" : "products"}</span><span>BOTANICAL PERSONAL CARE</span></div>
      {filtered.length ? (
        <div className="product-grid">{filtered.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      ) : (
        <div className="empty-results"><p className="eyebrow">NO MATCHES FOUND</p><h2>Try another <i>search.</i></h2><p>We couldn&apos;t find a product matching “{query}”. Try a different name or category.</p><button className="button button-dark" type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></div>
      )}
    </>
  );
}
