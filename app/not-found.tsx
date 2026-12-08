import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-hero not-found-page">
      <div className="container">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page took a <i>wrong turn.</i></h1>
        <p>The page may have moved, or the link may be incorrect. Explore the Ivno collection or return home.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/"> <ArrowLeft size={17}/> Back to home</Link>
          <Link className="under-link" href="/products">Explore products <ArrowUpRight size={16}/></Link>
        </div>
      </div>
    </section>
  );
}
