"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

export default function LoadingSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    try { if (sessionStorage.getItem("ivno-intro")) return; sessionStorage.setItem("ivno-intro", "1"); } catch {}
    setVisible(true);
    const hold = window.setTimeout(() => setLeaving(true), 350);
    const remove = window.setTimeout(() => setVisible(false), 800);
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(remove);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`loading-splash${leaving ? " is-leaving" : ""}`} role="status" aria-label="Loading Ivno Herbal Cosmetics">
      <div className="splash-content">
        <div className="splash-emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="43" />
            <path d="M50 73V34M50 51C36 51 28 43 28 31C41 30 50 38 50 51ZM50 58C64 58 73 49 73 37C60 36 50 44 50 58Z" />
            <path d="M39 73H61" />
          </svg>
        </div>
        <p className="splash-wordmark">IVNO</p>
        <p className="splash-subtitle">HERBAL COSMETICS</p>
        <span className="splash-rule" aria-hidden="true"><i /></span>
        <p className="splash-tagline">CONNECTING TO NATURE</p>
        <div className="splash-contact">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phoneDial}`}>Call {siteConfig.phone}</a>
        </div>
      </div>
    </div>
  );
}
