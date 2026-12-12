"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

/**
 * Shows once per session. The <html class="splash-active"> flag is set by a
 * blocking script in the document head, so repeat views never flash it.
 * On exit it fires "ivno:ready", which the hero waits for before revealing.
 */
export default function LoadingSplash() {
  const [present, setPresent] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("splash-js");
    const announce = () => window.dispatchEvent(new Event("ivno:ready"));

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
    <div className={`loading-splash${leaving ? " is-leaving" : ""}`} role="status" aria-label="Loading Ivno Herbal Cosmetics">
      <div className="splash-content">
        <div className="splash-emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="43" />
            <path d="M50 80V34" />
            <path d="M50 56C36 56 27 46 27 33c14-1 23 9 23 23Z" />
            <path d="M50 64c14 0 23-10 23-23-14-1-23 9-23 23Z" />
          </svg>
        </div>
        <p className="splash-wordmark">IVNO</p>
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
