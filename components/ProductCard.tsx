import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.slug}`} style={{ "--accent": product.accent } as CSSProperties}>
      <div className="product-image product-image-editorial">
        <Image src={product.image} alt={`${product.name} herbal powder with natural botanical ingredients`} fill sizes="(max-width: 700px) 50vw, 25vw" />
        <span className="image-label">{product.category.toUpperCase()}</span>
        <span className="product-image-arrow"><ArrowUpRight size={19}/></span>
      </div>
      <div className="product-meta"><span><i className="swatch" aria-hidden="true" />{product.category}</span><span>IVNO / {product.slug.toUpperCase()}</span></div>
      <h3>{product.name}</h3>
      <p>{product.shortDescription}</p>
      <span className="text-link">Discover product <ArrowUpRight size={14}/></span>
    </Link>
  );
}
