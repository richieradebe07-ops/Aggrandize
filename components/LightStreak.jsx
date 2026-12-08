// Abstract orange light-streak visual for the redesigned hero — a handful
// of curved, gradient-stroked paths plus a soft blurred glow, all inline
// SVG so there's no image to load. Purely decorative (aria-hidden).
// `animate-float`'s transform is zeroed by the sitewide
// prefers-reduced-motion rule in globals.css.
export default function LightStreak({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="h-full w-full animate-float"
        style={{ animationDuration: "14s" }}
      >
        <defs>
          <linearGradient id="streak-a" x1="60" y1="520" x2="540" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FF5A0A" stopOpacity="0" />
            <stop offset="0.45" stopColor="#FF5A0A" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFB380" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="streak-b" x1="520" y1="500" x2="90" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FF2F00" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FF7A33" stopOpacity="0.7" />
            <stop offset="1" stopColor="#FF5A0A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="300" cy="300" r="190" fill="url(#streak-a)" opacity="0.08" style={{ filter: "blur(60px)" }} />

        <path
          d="M70 480 C 180 420, 220 300, 150 220 S 340 60, 520 110"
          stroke="url(#streak-a)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M90 160 C 200 230, 260 180, 330 260 S 460 420, 540 460"
          stroke="url(#streak-b)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M130 430 C 230 380, 280 260, 220 190 S 400 90, 500 60"
          stroke="url(#streak-a)"
          strokeWidth="1.25"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
