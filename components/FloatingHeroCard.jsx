// Small floating callout card for the hero — real one-line value props
// (not decorative-only), positioned absolutely by the caller via
// `className`. The gentle float is the shared `animate-float` keyframe
// (globals.css zeroes it under prefers-reduced-motion).
export default function FloatingHeroCard({ label, sublabel, className = "", delayClass = "" }) {
  return (
    <div
      className={`absolute hidden rounded-2xl border border-ivory/15 bg-nearblack/60 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur sm:block ${className}`}
    >
      <div
        className={`animate-float ${delayClass}`}
        style={{ animationDuration: "9s" }}
      >
        <p className="text-sm font-semibold text-ivory">{label}</p>
        {sublabel && <p className="mt-0.5 text-xs text-ivory/55">{sublabel}</p>}
      </div>
    </div>
  );
}
