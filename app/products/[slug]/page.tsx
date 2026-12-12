import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { products } from "@/lib/products";
import ProductPurchasePanel from "@/components/ProductPurchasePanel";
import Reveal from "@/components/Reveal";
import type { CSSProperties } from "react";
import Sieve from "@/components/Sieve";
import ProductGallery from "@/components/ProductGallery";
import QuoteButton from "@/components/QuoteButton";
import { ProductSchema, BreadcrumbSchema } from "@/components/StructuredData";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const p=products.find(x=>x.slug===slug);
  if(!p) return {};
  const canonical=`/products/${p.slug}`;
  const description=`${p.shortDescription} ${p.description}`.slice(0,300);
  return {
    title:p.name,
    description,
    alternates:{canonical},
    openGraph:{title:`${p.name} | Ivno Herbal Cosmetics`,description,url:canonical,images:[{url:p.image,alt:`${p.name} by Ivno Herbal Cosmetics`}]},
    twitter:{card:"summary_large_image",title:`${p.name} | Ivno Herbal Cosmetics`,description,images:[p.image]},
  };
}
export default async function ProductDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();return <><ProductSchema product={p}/><BreadcrumbSchema product={p}/><div className="container breadcrumb"><Link href="/products"><ArrowLeft size={15}/> Back to products</Link><span>/</span><span>{p.name}</span></div><section className="container detail-layout" style={{ "--accent": p.accent } as CSSProperties}><Reveal className="detail-image"><ProductGallery product={p}/></Reveal><Reveal className="detail-copy" variant="right"><p className="eyebrow">{p.category.toUpperCase()} · IVNO COLLECTION</p><h1>{p.name}</h1><p className="detail-lede">{p.shortDescription}</p><ProductPurchasePanel product={p}/><div className="detail-quote"><QuoteButton label="Get a quote for this product"/><p className="detail-ship">Ships across India · Retail &amp; bulk orders welcome</p></div></Reveal></section><section className="container product-info"><div className="info-panel"><p className="eyebrow">OVERVIEW</p><h2>About this <i>product.</i></h2><p>{p.description}</p></div><div className="info-panel"><p className="eyebrow">INGREDIENTS</p><h2>What&apos;s <i>inside.</i></h2><ul>{p.ingredients.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul></div><div className="info-panel"><p className="eyebrow">PRODUCT NOTES</p><h2>Made for your <i>ritual.</i></h2><ul>{p.benefits.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul></div><div className="info-panel"><p className="eyebrow">HOW TO USE</p><h2>A simple <i>guide.</i></h2><p>{p.usage}</p></div></section><section className="related-section"><div className="container"><div className="section-heading"><h2>More to <i>explore.</i></h2><Link className="text-link" href="/products">All products <ArrowUpRight size={16}/></Link></div><div className="product-grid">{products.filter(x=>x.slug!==p.slug).slice(0,3).map(x=><div key={x.slug}><Link href={`/products/${x.slug}`} className="related-link"><Image src={x.image} alt={`${x.name} herbal powder`} width={320} height={260}/><h3>{x.name}</h3><span>Discover product ↗</span></Link></div>)}</div></div></section></>}
