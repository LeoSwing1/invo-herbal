import { absoluteUrl, siteConfig } from "@/lib/site";
import type { Product } from "@/lib/products";

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Organization + website. Rendered once, in the root layout. */
export function OrganizationSchema() {
  const sameAs = [siteConfig.instagramUrl].filter(Boolean);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        slogan: siteConfig.tagline,
        description:
          "Ivno Herbal Cosmetics offers a range of herbal powders and personal-care essentials inspired by traditional botanical ingredients.",
        email: siteConfig.email,
        telephone: siteConfig.phoneDial,
        ...(sameAs.length ? { sameAs } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: siteConfig.email,
          telephone: siteConfig.phoneDial,
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
      }}
    />
  );
}

/** Product detail. Offers are omitted deliberately until real prices exist. */
export function ProductSchema({ product }: { product: Product }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.shortDescription,
        image: absoluteUrl(product.image),
        category: product.category,
        url: absoluteUrl(`/products/${product.slug}`),
        brand: { "@type": "Brand", name: siteConfig.name },
      }}
    />
  );
}

export function BreadcrumbSchema({ product }: { product: Product }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
          { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(`/products/${product.slug}`) },
        ],
      }}
    />
  );
}
