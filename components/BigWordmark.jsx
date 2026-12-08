// Giant edge-bleeding lettering — purely typographic texture (the real
// clickable wordmark is the small Logo in the header), so this is
// aria-hidden and not a link. Negative margins let it run past the
// section's own horizontal padding; the parent needs `overflow-hidden`.
export default function BigWordmark({ text = "AGGRANDIZE", className = "" }) {
  return (
    <p
      aria-hidden="true"
      className={`-mx-5 select-none whitespace-nowrap text-center font-body text-wordmark font-extrabold leading-none tracking-tight text-ivory/10 sm:-mx-8 ${className}`}
    >
      {text}
    </p>
  );
}
