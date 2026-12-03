"use client";

import { useEffect, useRef } from "react";

/** Seven particles that fall into a rule — the section transition. */
export default function Settle() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.unobserve(node);
      }
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="settle" ref={ref} aria-hidden="true">
      {Array.from({ length: 7 }).map((_, index) => <i key={index} />)}
    </div>
  );
}
