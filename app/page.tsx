import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf, ShieldCheck, Sparkles, Sprout, CircleCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import Lines from "@/components/Lines";
import Sieve from "@/components/Sieve";
import Motes from "@/components/Motes";
import Settle from "@/components/Settle";
import HeroLight from "@/components/HeroLight";
import BotanicalMarquee from "@/components/BotanicalMarquee";
import ShippingBand from "@/components/ShippingBand";
import QuoteButton from "@/components/QuoteButton";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const rituals = (["Hair Care", "Skin Care", "Herbal Blends"] as const).map((category) => ({
  category,
  count: products.filter((product) => product.category === category).length,
  href: `/products?category=${encodeURIComponent(category)}`,
  description: {
    "Hair Care": "Traditional botanical powders for hair-care rituals.",
    "Skin Care": "Familiar ingredients for simple skincare routines.",
    "Herbal Blends": "Considered blends from the growing Ivno collection.",
  }[category],
}));

export default function Home() {
  return <>
    <section className="hero hero-premium">
      <HeroLight />
      <div className="hero-copy">
        <p className="eyebrow"><span/> BOTANICAL PERSONAL CARE · IVNO HERBAL COSMETICS</p>
        <h1><Lines onLoad lines={["Come back", <i key="nature">to nature.</i>]} /></h1>
        <p className="hero-lede">Thoughtful herbal essentials inspired by botanical traditions. Discover simple ingredients and everyday rituals for hair and skin care.</p>
        <div className="hero-actions"><Link className="button button-light" href="/products"><span>Explore the collection</span> <ArrowUpRight size={17}/></Link><QuoteButton className="button button-outline" label="Get a quote" /><Link className="under-link" href="/about">The Ivno philosophy <span>→</span></Link></div>
        <div className="hero-assurance"><span><Leaf size={15}/> Botanical inspiration</span><span><CircleCheck size={15}/> Clear product details</span></div>
        <div className="hero-footnote"><span>{products.length} PRODUCTS IN THE COLLECTION</span><span>MAKE EVERY DAY BETTER VIA NATURE</span></div>
      </div>
      <div className="hero-art">
        <Image src="/images/botanical-powders.webp" alt="A collection of traditional herbal powders including Amla, Reetha, Shikakai, Ubtan and Indigo" fill priority unoptimized sizes="(max-width: 800px) 100vw, 50vw"/>
        <Sieve variant="rings" className="hero-sieve" />
        <Sieve variant="mesh" className="hero-mesh" />
        <Motes />
        <div className="hero-stamp"><Leaf size={19}/><span>ROOTED IN<br/>NATURE</span></div>
        <div className="hero-image-caption">A MORE MINDFUL EVERYDAY RITUAL</div>
      </div>
    </section>
    <BotanicalMarquee />
    <ShippingBand />

    <section className="intro-section container"><div className="section-kicker">THE IVNO APPROACH</div><Reveal className="intro-grid"><h2><Lines lines={["Simple rituals.", <i key="roots">Botanical roots.</i>]} /></h2><div><p className="large-copy">Everyday care can feel a little more connected to nature.</p><p className="muted">Ivno Herbal Cosmetics brings together a growing range of herbal powders and personal-care essentials. We believe choosing your routine should begin with clear information, thoughtful presentation and ingredients you can understand.</p><Link href="/about" className="text-link">Get to know Ivno <ArrowUpRight size={16}/></Link></div></Reveal></section>

    <Settle />

    <section className="ritual-section"><div className="container"><div className="section-kicker">FIND YOUR RITUAL</div><div className="ritual-grid">{rituals.map((ritual, index) => <Reveal key={ritual.category} delay={index * 110}><Link className={`ritual-card ritual-card-${index + 1}`} href={ritual.href}><span className="ritual-number">{ritual.count} {ritual.count === 1 ? "product" : "products"}</span><div><h3>{ritual.category}</h3><p>{ritual.description}</p><span className="ritual-link">Explore category <ArrowUpRight size={15}/></span></div><Sieve variant={index === 1 ? "mesh" : "arc"} /></Link></Reveal>)}</div></div></section>

    <section className="products-section"><div className="container"><div className="section-kicker">THE COLLECTION</div><div className="section-heading"><div><p className="eyebrow">A PLACE TO BEGIN</p><h2><Lines lines={["Explore our", <i key="essentials">essentials.</i>]} /></h2></div><Link href="/products" className="under-link">View all {products.length} products <span>→</span></Link></div><div className="product-grid">{products.slice(0,4).map((p,index)=><Reveal key={p.slug} delay={index * 90}><ProductCard product={p}/></Reveal>)}</div><div className="collection-bottom"><span>THE IVNO BOTANICAL COLLECTION</span><Link className="text-link" href="/products">Discover all products <ArrowUpRight size={16}/></Link></div></div></section>

    <section className="editorial-section"><div className="editorial-art"><Image src="/images/products/ubtan.webp" alt="Ubtan herbal powder with turmeric roots and rose petals" fill unoptimized sizes="(max-width: 760px) 100vw, 45vw"/><Sieve variant="rings" className="editorial-sieve" /><span className="editorial-image-note">A CLOSER LOOK AT NATURE</span></div><Reveal className="editorial-copy" variant="right"><p className="eyebrow">ROOTED IN BOTANICAL TRADITION</p><h2><Lines lines={["Ingredients with", <i key="story">a story to tell.</i>]} /></h2><p>From Amla and Reetha to Multani Mitti and Indigo, explore familiar botanicals through a clear, considered product catalogue. Each product page is designed to help you understand what is included and how to use it.</p><Link href="/products" className="button button-dark"><span>Explore the ingredients</span> <ArrowUpRight size={16}/></Link></Reveal></section>

    <section className="values-section"><div className="container"><div className="section-kicker">WHAT MATTERS TO US</div><div className="values-heading"><h2><Lines lines={["Care, with", <i key="intention">intention.</i>]} /></h2><p>Our focus is on clear product information, considered presentation and a welcoming experience from discovery to enquiry.</p></div><div className="value-grid"><Reveal delay={0}><article><span className="value-icon"><Sprout/></span><h3>Botanical inspiration</h3><p>Herbal ingredients and traditions are at the heart of our growing collection.</p></article></Reveal><Reveal delay={100}><article><span className="value-icon"><ShieldCheck/></span><h3>Clarity comes first</h3><p>We aim to make ingredients, directions and product details easy to understand.</p></article></Reveal><Reveal delay={200}><article><span className="value-icon"><Sparkles/></span><h3>Everyday rituals</h3><p>Thoughtful essentials designed to find a place in your personal-care routine.</p></article></Reveal></div></div></section>

    <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">LET&apos;S CONNECT</p><h2><Lines lines={["Have a product", <i key="mind">in mind?</i>]} /></h2></div><div><p>Our team would be happy to help with product information, availability, bulk requirements and distribution enquiries from across India.</p><div className="cta-actions"><Link className="button button-light" href="/contact"><span>Talk to Ivno</span> <ArrowUpRight size={17}/></Link><QuoteButton className="button button-outline-light" label="Get a quote" /></div></div></div></section>
  </>;
}
