import RevealOnScroll from "./RevealOnScroll";

// Discover / Build / Launch — three big numbered steps for the redesigned
// Process section. Simpler than ProcessTimeline (no scroll-fill line; this
// section sits on the off-white background, not a fixed-dark one), sized
// for exactly 3 steps rather than reusing ProcessTimeline's 5-step grid.
export default function ProcessSteps({ steps }) {
  return (
    <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
      {steps.map((step, i) => (
        <RevealOnScroll key={step.title} as="li" variant="tech" delay={i * 100}>
          <span className="font-body text-sm font-semibold text-brass">[{step.number}]</span>
          <h3 className="mt-3 font-body text-2xl font-extrabold text-ink dark:text-ivory sm:text-3xl">
            {step.title}
          </h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60 dark:text-ivory/60">
            {step.description}
          </p>
        </RevealOnScroll>
      ))}
    </ol>
  );
}
