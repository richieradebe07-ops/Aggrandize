// Decorative backdrop for the redesign's fixed-dark sections (Hero,
// Services, CTA banner) — a faint dot-grid plus a slow-drifting red-to-
// orange glow. Unlike AmbientBackdrop (which flips its dot/glow color with
// the light/dark toggle via CSS custom properties), these sections are
// *always* near-black regardless of the toggle, so the colors here are
// hardcoded rather than reading --dot-rgb/--glow-rgb.
//
// Purely visual, no content of its own — always aria-hidden. Drop into any
// `relative overflow-hidden` container with a near-black background.
export default function DarkSectionGlow({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(245, 240, 234, 0.18) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 65% 60% at 50% 30%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 60% at 50% 30%, black 30%, transparent 75%)",
        }}
      />
      <div className="absolute left-1/2 top-[15%] h-[480px] w-[480px] -translate-x-1/2">
        <div
          className="h-full w-full animate-float rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,90,10,0.45), rgba(255,60,10,0.15) 55%, transparent 75%)",
          }}
        />
      </div>
    </div>
  );
}
