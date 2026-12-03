"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

/**
 * Shows once per session. The <html class="splash-active"> flag is set by a
 * blocking script in the document head, so repeat views never flash it.
 * On exit it fires "invo:ready", which the hero waits for before revealing.
 */
export default function LoadingSplash() {
  const [present, setPresent] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("splash-js");
    const announce = () => window.dispatchEvent(new Event("invo:ready"));

    if (!root.classList.contains("splash-active")) {
      setPresent(false);
      announce();
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setTimeout(() => setLeaving(true), reduced ? 300 : 1900);
    const finish = window.setTimeout(() => {
      root.classList.remove("splash-active");
      setPresent(false);
      announce();
    }, reduced ? 500 : 2460);

    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(finish);
      root.classList.remove("splash-active");
      root.classList.remove("splash-js");
    };
  }, []);

  if (!present) return null;

  return (
    <div className={`loading-splash${leaving ? " is-leaving" : ""}`} role="status" aria-label="Loading Invo Herbal Cosmetics">
      <div className="splash-content">
        <div className="splash-emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="43" />
            <path d="M50 73V34M50 51C36 51 28 43 28 31C41 30 50 38 50 51ZM50 58C64 58 73 49 73 37C60 36 50 44 50 58Z" />
            <path d="M39 73H61" />
          </svg>
        </div>
        <p className="splash-wordmark">INVO</p>
        <p className="splash-subtitle">HERBAL COSMETICS</p>
        <span className="splash-rule" aria-hidden="true"><i /></span>
        <p className="splash-tagline">{siteConfig.taglineCaps}</p>
        <div className="splash-contact">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phoneDial}`}>Call {siteConfig.phone}</a>
        </div>
      </div>
    </div>
  );
}
