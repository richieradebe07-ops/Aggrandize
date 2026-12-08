// Plain thin divider line between the redesigned homepage's sections —
// deliberately a flat hairline rather than the flourish SectionDivider used
// elsewhere on the site, per the redesign's "thin divider lines" style cue.
// `dark` is for use inside a fixed-dark section (always near-black,
// independent of the light/dark toggle); omit it on normal sections, where
// it follows the toggle as usual.
export default function HairlineDivider({ dark = false, className = "" }) {
  return (
    <div
      className={`mx-auto h-px w-full max-w-content ${
        dark ? "bg-ivory/10" : "bg-ink/10 dark:bg-ivory/10"
      } ${className}`}
      role="presentation"
    />
  );
}
