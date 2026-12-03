type SieveProps = { variant?: "rings" | "mesh" | "arc"; className?: string };

/** Abstract shapes drawn from ground botanicals: grind rings, sieve mesh, mortar arcs. */
export default function Sieve({ variant = "rings", className = "" }: SieveProps) {
  return (
    <span className={`sieve ${className}`} aria-hidden="true">
      {variant === "rings" && (
        <svg viewBox="0 0 200 200" className="sieve-rings">
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="74" />
          <circle cx="100" cy="100" r="54" strokeDasharray="2 7" />
          <circle cx="100" cy="100" r="33" />
          <circle cx="100" cy="100" r="13" strokeDasharray="1 5" />
        </svg>
      )}
      {variant === "mesh" && (
        <svg viewBox="0 0 120 120" className="sieve-mesh">
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 8 }).map((__, col) => (
              <circle key={`${row}-${col}`} cx={10 + col * 14} cy={10 + row * 14} r={row % 2 === col % 2 ? 1.5 : 2.4} />
            )),
          )}
        </svg>
      )}
      {variant === "arc" && (
        <svg viewBox="0 0 200 110" className="sieve-arc">
          <path d="M4 106a96 96 0 0 1 192 0" />
          <path d="M30 106a70 70 0 0 1 140 0" strokeDasharray="3 8" />
          <path d="M58 106a42 42 0 0 1 84 0" />
        </svg>
      )}
    </span>
  );
}
