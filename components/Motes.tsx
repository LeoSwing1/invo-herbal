/** Powder motes drifting upward — the only ambient motion on the page. */
export default function Motes() {
  return (
    <span className="motes" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => <i key={index} />)}
    </span>
  );
}
