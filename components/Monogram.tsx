/** The IVNO mark — a sprig drawn from two leaves on a single stem. */
export default function Monogram({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M50 80V34" />
      <path d="M50 56C36 56 27 46 27 33c14-1 23 9 23 23Z" />
      <path d="M50 64c14 0 23-10 23-23-14-1-23 9-23 23Z" />
    </svg>
  );
}
