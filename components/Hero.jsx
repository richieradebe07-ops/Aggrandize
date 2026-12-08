import Button from "./Button";
import DarkSectionGlow from "./DarkSectionGlow";
import LightStreak from "./LightStreak";
import BigWordmark from "./BigWordmark";
import FloatingHeroCard from "./FloatingHeroCard";
import GrainTexture from "./GrainTexture";
import { SITE } from "@/lib/content";

// Fixed-dark hero (near-black, regardless of the light/dark toggle) — see
// tailwind.config.js's `nearblack` token and DarkSectionGlow's comment.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-nearblack px-5 pb-0 pt-20 text-center sm:px-8 sm:pt-28">
      <DarkSectionGlow />
      <GrainTexture id="hero-grain" />

      <LightStreak className="absolute inset-x-0 top-0 mx-auto h-[420px] w-[420px] opacity-70 sm:h-[560px] sm:w-[560px]" />

      <FloatingHeroCard
        label="Mobile-first, every time"
        sublabel="Fast on any screen"
        className="left-[4%] top-[18%]"
      />
      <FloatingHeroCard
        label="One person, one studio"
        sublabel="No hand-offs, no account managers"
        className="right-[4%] top-[30%]"
        delayClass="[animation-delay:-4s]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ivory/50">
          {SITE.location}
        </p>
        <h1 className="mt-5 font-body text-hero-lg font-extrabold text-ivory">
          Websites built to <span className="text-brass">convert.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/60 sm:text-lg">
          {SITE.valueProp}
        </p>

        <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href="/contact" arrow className="w-full !bg-brass !text-ink sm:w-auto">
            Start a Project
          </Button>
          <Button
            href="#work"
            variant="secondary"
            arrow
            className="w-full !border-ivory/25 !text-ivory hover:!text-brass sm:w-auto"
          >
            View Our Work
          </Button>
        </div>
      </div>

      <div className="relative z-10 mt-20 overflow-hidden sm:mt-28">
        <BigWordmark />
      </div>
    </section>
  );
}
