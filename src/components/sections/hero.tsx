import Image from "next/image";
import { ArrowDown, Linkedin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GlitchText } from "@/components/ui/glitch-text";
import { SITE_CONFIG } from "@/lib/constants";

/** On phones the buttons stack, so they share the photo's width. */
const HERO_BUTTON = "w-[260px] sm:w-auto";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-grid"
      aria-label="Introduction"
    >
      {/* Gradient background orb — smaller blur on mobile for GPU perf */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[300px] w-[300px] rounded-full bg-accent/5 blur-[60px] md:h-[500px] md:w-[500px] md:blur-[120px]" />
      </div>

      {/*
        The hero deliberately has no entrance animation. framer-motion
        serialises `initial` into the prerendered HTML as opacity:0, which
        meant the LCP element could not paint until the JS bundle downloaded
        and hydrated. Everything above the fold now paints with the document,
        and the buttons are plain anchors, so they work before (or without)
        JavaScript. GlitchText still animates the second heading line.
      */}
      <div className="relative mx-auto w-full max-w-6xl px-6 py-28">
        {/* Two-column layout: text left, photo right */}
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-center md:gap-14">
          {/* Text column */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="max-w-2xl font-bold tracking-tight text-foreground">
              <span className="block text-4xl leading-[1.08] sm:text-5xl lg:text-[4.25rem]">
                {SITE_CONFIG.jobTitle}.
              </span>
              <GlitchText
                text={"Software Engineer.\nFormer D1 Athlete."}
                className="mt-4 grid whitespace-pre-line font-bold font-sans gradient-text text-[1.8rem] leading-[1.15] sm:text-4xl lg:text-[3.1rem]"
                delay={800}
                speed={28}
              />
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              I keep the infrastructure behind AI running reliably and build
              intelligent software that brings artificial intelligence to the
              sport I grew up playing.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
              <a
                href="#projects"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: HERO_BUTTON,
                })}
              >
                Explore My Work
                <ArrowDown className="h-5 w-5" />
              </a>
              <a
                href="#experience"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className: HERO_BUTTON,
                })}
              >
                My Experience
              </a>
              <a
                href="#contact"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className: HERO_BUTTON,
                })}
              >
                Get in Touch
              </a>
              {/* GitHub is deliberately not a top-of-page CTA: the public
                  repos contain no security work — coursework is restricted
                  and StrokeVision is a startup — so it undersells the case
                  this page is making. It remains in the footer. */}
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <Linkedin className="h-[22px] w-[22px]" />
              </a>
            </div>
          </div>

          {/* Photo column */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-accent/20 to-purple-500/20 blur-sm" />
              <Image
                src="/HeadShot4.jpg"
                alt="Andrew Vu"
                width={340}
                height={420}
                sizes="(max-width: 1023px) 260px, 340px"
                className="relative h-[340px] w-[260px] rounded-2xl border-2 border-border object-cover shadow-2xl lg:h-[420px] lg:w-[340px]"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
