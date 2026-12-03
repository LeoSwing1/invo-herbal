"use client";

import { useEffect } from "react";

/** Moves the hero's soft light toward the pointer. Pointer devices only. */
export default function HeroLight({ target = ".hero-premium" }: { target?: string }) {
  useEffect(() => {
    const node = document.querySelector<HTMLElement>(target);
    if (!node) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let x = 20;
    let y = 30;
    const apply = () => {
      frame = 0;
      node.style.setProperty("--mx", `${x}%`);
      node.style.setProperty("--my", `${y}%`);
    };
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width) * 100;
      y = ((event.clientY - rect.top) / rect.height) * 100;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    node.addEventListener("pointermove", onMove);
    return () => {
      node.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [target]);

  return null;
}
