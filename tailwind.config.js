/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm off-white — was #FAF8F3; nudged toward the redesign's
        // #F5F0EA. Every existing bg-ivory/dark:text-ivory class inherits
        // the new shade automatically, no class renames needed.
        ivory: "#F5F0EA",
        ink: "#1B1A17",
        // Was gold (#A9823C) — repointed to the redesign's orange accent
        // rather than introducing a second accent token and rewiring every
        // text-brass/border-brass/bg-brass usage across the site.
        brass: "#FF5A0A",
        // Muted grey-ink tone for "before" states (e.g. ChanceChart) —
        // deliberately understated next to the accent, not a neutral gray.
        dormant: "#8A8880",
        // Fixed-dark section background (hero, services rows, CTA banner)
        // — independent of the light/dark toggle, which keeps using
        // ink/ivory as before on every other section and page.
        nearblack: "#0A0A0A",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      // Fluid display headings — same min/max pixel sizes as the
      // `text-4xl ... sm:text-5xl` / `text-3xl ... sm:text-4xl` pairs they
      // replace (so nothing changes at the extremes of the viewport), but
      // scale smoothly in between instead of jumping at the `sm` breakpoint.
      // Extends (doesn't replace) Tailwind's own scale — text-sm, text-xl
      // etc. are unaffected.
      fontSize: {
        "display-md": ["clamp(1.875rem, 1.4rem + 2.14vw, 2.25rem)", { lineHeight: "1.2" }],
        "display-lg": ["clamp(2.25rem, 1.29rem + 4.29vw, 3rem)", { lineHeight: "1.1" }],
        // Redesign's "huge bold sans-serif headline" scale — bigger ceiling
        // than display-lg, used with font-body font-extrabold rather than
        // the serif font-display.
        "hero-md": ["clamp(2.5rem, 1.7rem + 3.5vw, 3.75rem)", { lineHeight: "1.05" }],
        "hero-lg": ["clamp(3rem, 1.2rem + 7.5vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.01em" }],
        // Edge-bleeding giant lettering (hero bottom, section wordmarks).
        "wordmark": ["clamp(4.5rem, -1rem + 22vw, 13rem)", { lineHeight: "0.85" }],
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Same reveal, plus a blur-to-focus pass for a more modern, precise
        // feel — opt in via RevealOnScroll's `variant="tech"` prop.
        revealBlur: {
          "0%": { opacity: "0", transform: "translateY(16px)", filter: "blur(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)", filter: "blur(0)" },
        },
        // Slow ambient drift for the hero's background glow — deliberately
        // gentle, meant to be felt more than seen.
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(14px, -18px) scale(1.06)" },
        },
        // A brief brass flash — used on the Get Started running total to
        // signal "this number just changed" without a number ticker.
        flashHighlight: {
          "0%": { backgroundColor: "rgba(169,130,60,0.35)" },
          "100%": { backgroundColor: "rgba(169,130,60,0.1)" },
        },
      },
      animation: {
        reveal: "reveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "reveal-blur": "revealBlur 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        float: "float 10s ease-in-out infinite",
        "flash-highlight": "flashHighlight 900ms ease-out forwards",
      },
    },
  },
  plugins: [],
};
