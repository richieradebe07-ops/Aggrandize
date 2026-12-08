import Link from "next/link";
import Hero from "@/components/Hero";
import HairlineDivider from "@/components/HairlineDivider";
import RevealOnScroll from "@/components/RevealOnScroll";
import ProjectCard from "@/components/ProjectCard";
import FounderTeaser from "@/components/FounderTeaser";
import ProcessSteps from "@/components/ProcessSteps";
import NumberedServiceRow from "@/components/NumberedServiceRow";
import DarkSectionGlow from "@/components/DarkSectionGlow";
import Button from "@/components/Button";
import WhatsAppButton from "@/components/WhatsAppButton";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import FAQSchema from "@/components/FAQSchema";
import {
  PROJECTS,
  FAQS,
  PROCESS_STEPS,
  HOMEPAGE_SERVICES,
  FOUNDING_OFFER,
  FOUNDING_SPOTS_REMAINING,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <LocalBusinessSchema />
      <FAQSchema faqs={FAQS} />

      <Hero />

      {/* Services — fixed-dark, continues straight off the hero */}
      <section className="relative overflow-hidden bg-nearblack px-5 py-20 sm:px-8 sm:py-28">
        <DarkSectionGlow className="opacity-60" />
        <div className="relative z-10 mx-auto max-w-content">
          <RevealOnScroll variant="tech" className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">
              Services
            </p>
            <h2 className="mt-3 font-body text-hero-md font-extrabold text-ivory">
              What we <span className="text-brass">build.</span>
            </h2>
          </RevealOnScroll>

          <div className="mt-10">
            {HOMEPAGE_SERVICES.map((service, i) => (
              <RevealOnScroll key={service.number} variant="tech" delay={i * 80}>
                <NumberedServiceRow
                  number={service.number}
                  title={service.title}
                  description={service.description}
                />
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/services"
              className="text-sm font-semibold text-ivory underline decoration-brass/50 underline-offset-4 hover:text-brass"
            >
              See full pricing & packages
            </Link>
          </div>
        </div>
      </section>

      {/* Work — off-white */}
      <section id="work" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-content">
          <RevealOnScroll variant="tech" className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">
              Work
            </p>
            <h2 className="mt-3 font-body text-hero-md font-extrabold text-ink dark:text-ivory">
              Real <span className="text-brass">projects.</span>
            </h2>
            <p className="mt-4 max-w-md text-ink/60 dark:text-ivory/60">
              A published client case study, plus a demo showing what we can
              build — more case studies on the way as each new project
              launches.
            </p>
          </RevealOnScroll>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <RevealOnScroll key={project.slug} delay={i * 100} variant="tech">
                <ProjectCard project={project} featured />
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/work"
              className="text-sm font-semibold text-ink underline decoration-brass/50 underline-offset-4 hover:text-brass dark:text-ivory"
            >
              See all work
            </Link>
          </div>
        </div>
      </section>

      <HairlineDivider className="my-4" />

      {/* Process — off-white */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-content">
          <RevealOnScroll variant="tech" className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">
              Process
            </p>
            <h2 className="mt-3 font-body text-hero-md font-extrabold text-ink dark:text-ivory">
              How we <span className="text-brass">work.</span>
            </h2>
          </RevealOnScroll>

          <div className="mt-12">
            <ProcessSteps steps={PROCESS_STEPS} />
          </div>
        </div>
      </section>

      <HairlineDivider className="my-4" />

      {/* About the founder — off-white */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-content">
          <FounderTeaser />
        </div>
      </section>

      {/* CTA banner — fixed-dark */}
      <section className="relative overflow-hidden bg-nearblack px-5 py-20 sm:px-8 sm:py-28">
        <DarkSectionGlow className="opacity-70" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <h2 className="font-body text-hero-md font-extrabold text-ivory">
            Let&rsquo;s build something <span className="text-brass">real.</span>
          </h2>
          {FOUNDING_SPOTS_REMAINING > 0 && (
            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-brass">
              <span className="relative inline-flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
              </span>
              {FOUNDING_SPOTS_REMAINING} Founding Client spots remaining —{" "}
              {FOUNDING_OFFER.points[0]}
            </p>
          )}
          <p className="mx-auto mt-4 max-w-md text-ivory/60">
            Send us a brief and we&rsquo;ll reply with next steps within 24
            hours.
          </p>
          <div className="mx-auto mt-8 flex max-w-sm flex-col items-center gap-3">
            <Button href="/contact" arrow className="w-full !bg-brass !text-ink">
              Start a Project
            </Button>
            <WhatsAppButton
              variant="button"
              label="WhatsApp a question"
              className="!border-ivory/25 !text-ivory hover:!text-brass"
            />
          </div>
        </div>
      </section>
    </>
  );
}
