"use client";

import Image from "next/image";
import { useState } from "react";
import Sieve from "@/components/Sieve";
import type { Product } from "@/lib/products";

/** Four views of the same botanical: full, macro, ingredients, illustration. */
export default function ProductGallery({ product }: { product: Product }) {
  const views = [
    { src: product.image, label: "Product", alt: `${product.name} with its natural ingredients` },
    { src: `/images/products/${product.slug}-detail.webp`, label: "Texture", alt: `Close-up of the ${product.name} texture` },
    { src: `/images/products/${product.slug}-tone.webp`, label: "Ingredients", alt: `The botanical ingredients used in ${product.name}` },
    { src: `/images/${product.slug}.svg`, label: "Illustration", alt: `Illustration of ${product.name}` },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="gallery">
      <div className="gallery-main detail-image-editorial">
        <Image
          key={views[active].src}
          src={views[active].src}
          alt={views[active].alt}
          fill
          priority={active === 0}
          unoptimized
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <Sieve variant="mesh" className="detail-sieve" />
        <span className="image-label">HERBAL POWDER · BOTANICAL INGREDIENTS</span>
      </div>
      <div className="gallery-thumbs" role="tablist" aria-label="Product views">
        {views.map((view, index) => (
          <button
            key={view.src}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-label={view.label}
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
          >
            <Image src={view.src} alt="" width={72} height={72} unoptimized />
          </button>
        ))}
      </div>
    </div>
  );
}
