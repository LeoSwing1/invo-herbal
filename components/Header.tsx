import Link from "next/link";
import { Leaf, Menu } from "lucide-react";
export default function Header() {
  return <header className="site-header"><div className="container nav-wrap"><Link href="/" className="wordmark" aria-label="Invo Herbal Cosmetics home"><span className="mark"><Leaf size={19}/></span><span><strong>INVO</strong><small>HERBAL COSMETICS</small></span></Link><nav className="desktop-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/products">Products</Link><Link href="/contact">Contact</Link></nav><Link href="/contact" className="nav-cta">Enquire now <span>↗</span></Link><details className="mobile-menu"><summary aria-label="Open navigation"><Menu size={23}/></summary><div className="mobile-panel"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/products">Products</Link><Link href="/contact">Contact</Link></div></details></div></header>;
}
