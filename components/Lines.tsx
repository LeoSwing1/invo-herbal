"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * The page's single reveal gesture: each line rises out of its own mask.
 * `onLoad` waits for the splash to hand over instead of animating behind it.
 */
export default function Lines({
  lines,
  className = "",
  onLoad = false,
}: {
  lines: ReactNode[];
  className?: string;
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const show = () => node.classList.add("is-visible");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return;
    }

    if (onLoad) {
      if (document.documentElement.classList.contains("splash-active")) {
        window.addEventListener("ivno:ready", show, { once: true });
        return () => window.removeEventListener("ivno:ready", show);
      }
      const timer = window.setTimeout(show, 80);
      return () => window.clearTimeout(timer);
    }

    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.unobserve(node);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [onLoad]);

  return (
    <span ref={ref} className={`lines ${className}`}>
      {lines.map((line, index) => (
        <span className="ln" key={index}>
          <span style={{ "--i": index } as CSSProperties}>{line}</span>
        </span>
      ))}
    </span>
  );
}
