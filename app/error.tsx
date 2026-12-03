"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep the error available to hosting logs without exposing technical details to visitors.
    console.error("Invo website rendering error:", error);
  }, [error]);

  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">A TEMPORARY INTERRUPTION</p>
        <h1>Let&apos;s try that <i>again.</i></h1>
        <p>Something didn&apos;t load as expected. You can retry or return to the Invo homepage.</p>
        <div className="hero-actions">
          <button className="button button-dark" onClick={() => reset()}><RefreshCw size={17}/> Try again</button>
          <Link className="under-link" href="/">Back to home ↗</Link>
        </div>
      </div>
    </section>
  );
}
