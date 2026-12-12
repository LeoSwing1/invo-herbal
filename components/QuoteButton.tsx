"use client";

import { useState } from "react";
import QuoteDialog from "@/components/QuoteDialog";

export default function QuoteButton({
  className = "button button-dark",
  label = "Get a quote",
  children,
}: {
  className?: string;
  label?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children ?? <span>{label}</span>}
      </button>
      <QuoteDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
