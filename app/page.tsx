import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf, ShieldCheck, Sparkles, Sprout, CircleCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import BotanicalMarquee from "@/components/BotanicalMarquee";
import ProductCard from "@/components/ProductCard";
import { catalogueLive } from "@/lib/site";
import { products } from "@/lib/products";

const rituals = [
  { title: "Hair care", description: "Explore traditional botanical powders for your hair-care rituals.", href: "/products?category=Hair%20Care", number: "01" },
  { title: "Skin care", description: "Discover familiar ingredients for simple skincare routines.", href: "/products?category=Skin%20Care", number: "02" },
  { title: "Herbal blends", description: "Meet the considered blends in the growing Ivno collection.", href: "/products?category=Herbal%20Blends", number: "03" },
];

export default function Home() {
  return <>
    <section className="hero hero-premium">
      <div className="hero-copy">
        <p className="eyebrow"><span/> BOTANICAL PERSONAL CARE · IVNO HERBAL COSMETICS</p>
        <h1><span className="hero-line">Come back</span><br/><i className="hero-nature">to nature.</i></h1>
        <p className="hero-lede">Thoughtful herbal essentials inspired by botanical traditions. Discover simple ingredients and everyday rituals for hair and skin care.</p>
        <div className="hero-actions"><Link className="button button-light" href="/products">Explore the collection <ArrowUpRight size={17}/></Link><Link className="under-link" href="/about">The Ivno philosophy <span>→</span></Link></div>
        <div className="hero-assurance"><span><Leaf size={15}/> Botanical inspiration</span><span><CircleCheck size={15}/> Clear product details</span></div>
        <div className="hero-footnote"><span>BOTANICAL EDITION</span><span>HERITAGE · BOTANICALS · EVERYDAY CARE</span></div>
      </div>
      <div className="hero-art"><Image src="/images/botanical-powders.webp" alt="A collection of traditional herbal powders including Amla, Reetha, Shikakai, Ubtan and Indigo" fill priority unoptimized sizes="(max-width: 800px) 100vw, 50vw"/><div className="hero-orbit hero-orbit-one"/><div className="hero-orbit hero-orbit-two"/><div className="hero-stamp"><Leaf size={19}/><span>ROOTED IN<br/>NATURE</span></div><div className="hero-image-caption">A MORE MINDFUL EVERYDAY RITUAL</div></div>
    </section>
    <BotanicalMarquee />

    <section className="intro-section container"><div className="section-kicker">THE IVNO APPROACH <span>01 — 04</span></div><Reveal className="intro-grid"><h2>Simple rituals.<br/><i>Botanical roots.</i></h2><div><p className="large-copy">Everyday care can feel a little more connected to nature.</p><p className="muted">Ivno Herbal Cosmetics brings together a growing range of herbal powders and personal-care essentials. We believe choosing your routine should begin with clear information, thoughtful presentation and ingredients you can understand.</p><Link href="/about" className="text-link">Get to know Ivno <ArrowUpRight size={16}/></Link></div></Reveal></section>

    <section className="ritual-section"><div className="container"><div className="section-kicker">FIND YOUR RITUAL <span>02 — 04</span></div><div className="ritual-grid">{rituals.map((ritual, index) => <Reveal key={ritual.number} delay={index * 110}><Link className={`ritual-card ritual-card-${index + 1}`} href={ritual.href}><span className="ritual-number">{ritual.number}</span><div><h3>{ritual.title}</h3><p>{ritual.description}</p><span className="ritual-link">Explore category <ArrowUpRight size={15}/></span></div><span className="ritual-watermark">{ritual.number}</span></Link></Reveal>)}</div></div></section>

    <section className="products-section"><div className="container"><div className="section-kicker">THE COLLECTION <span>03 — 04</span></div><div className="section-heading"><div><p className="eyebrow">A PLACE TO BEGIN</p><h2>Explore our <i>essentials.</i></h2></div><Link href="/products" className="under-link">View the collection <span>→</span></Link></div>{catalogueLive ? <div className="product-grid">{products.slice(0,4).map((p,index)=><Reveal key={p.slug} delay={index * 90}><ProductCard product={p}/></Reveal>)}</div> : <div className="launch-panel"><p className="eyebrow">COMING SOON</p><h3>Nature, in the making.</h3><p>Our product photography and catalogue are being prepared. Connect with our team for launch enquiries.</p><Link className="button button-dark" href="/contact">Get in touch <ArrowUpRight size={16}/></Link></div>}<div className="collection-bottom"><span>THE IVNO BOTANICAL COLLECTION</span><Link className="text-link" href="/products">Discover all products <ArrowUpRight size={16}/></Link></div></div></section>

    <section className="editorial-section"><div className="editorial-art"><Image src="/images/products/ubtan.webp" alt="Ubtan herbal powder with turmeric roots and rose petals" fill unoptimized sizes="(max-width: 760px) 100vw, 45vw"/><span className="editorial-image-note">A CLOSER LOOK AT NATURE</span></div><Reveal className="editorial-copy" variant="right"><p className="eyebrow">ROOTED IN BOTANICAL TRADITION</p><h2>Ingredients with<br/><i>a story to tell.</i></h2><p>From Amla and Reetha to Multani Mitti and Indigo, explore familiar botanicals through a clear, considered product catalogue. Each product page is designed to help you understand what is included and how to use it.</p><Link href="/products" className="button button-dark">Explore the ingredients <ArrowUpRight size={16}/></Link></Reveal></section>

    <section className="values-section"><div className="container"><div className="section-kicker">WHAT MATTERS TO US <span>04 — 04</span></div><div className="values-heading"><h2>Care, with <i>intention.</i></h2><p>Our focus is on clear product information, considered presentation and a welcoming experience from discovery to enquiry.</p></div><div className="value-grid"><Reveal delay={0}><article><span className="value-icon"><Sprout/></span><h3>Botanical inspiration</h3><p>Herbal ingredients and traditions are at the heart of our growing collection.</p></article></Reveal><Reveal delay={100}><article><span className="value-icon"><ShieldCheck/></span><h3>Clarity comes first</h3><p>We aim to make ingredients, directions and product details easy to understand.</p></article></Reveal><Reveal delay={200}><article><span className="value-icon"><Sparkles/></span><h3>Everyday rituals</h3><p>Thoughtful essentials designed to find a place in your personal-care routine.</p></article></Reveal></div></div></section>

    <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">LET&apos;S CONNECT</p><h2>Have a product<br/><i>in mind?</i></h2></div><div><p>Our team would be happy to help with product information, availability, bulk requirements and distribution enquiries from across India.</p><Link className="button button-light" href="/contact">Talk to Ivno <ArrowUpRight size={17}/></Link></div></div></section>
  </>;
}
