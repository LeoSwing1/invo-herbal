"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function LoadingSplash() {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);
  const [phase, setPhase] = useState<"intro" | "route" | "hidden">("intro");

  useEffect(() => {
    const initial = previous.current === null;
    previous.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("hidden");
      return;
    }
    setPhase(initial ? "intro" : "route");
    const hide = window.setTimeout(() => setPhase("hidden"), initial ? 1530 : 780);
    return () => { window.clearTimeout(hide); };
  }, [pathname]);

  if (phase === "hidden") return null;
  return (
    <div key={pathname} className={`loading-splash branded-transition ${phase === "route" ? "is-route" : ""}`} role="status" aria-label="Loading IVNO Herbal Cosmetics">
      <div className="splash-content" key={pathname}>
        <div className="splash-emblem" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="43"/><path d="M50 73V34M50 51C36 51 28 43 28 31C41 30 50 38 50 51ZM50 58C64 58 73 49 73 37C60 36 50 44 50 58ZM39 73H61"/></svg>
        </div>
        <p className="splash-wordmark">IVNO</p>
        <p className="splash-subtitle">HERBAL COSMETICS</p>
        <span className="splash-rule" aria-hidden="true"><i /></span>
        <p className="splash-tagline">CONNECTING TO NATURE</p>
      </div>
    </div>
  );
}
