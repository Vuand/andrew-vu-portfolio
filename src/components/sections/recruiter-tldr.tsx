import { AboutCards } from "@/components/sections/about-cards";
import { FadeIn } from "@/components/ui/motion-wrapper";

export function RecruiterTLDR() {
  return (
    <section className="py-12 md:py-16" aria-label="About me">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:gap-14">
        <FadeIn>
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            About Me
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-foreground/80">
            <p>
              I&rsquo;m Andrew Vu, an AI infrastructure engineer, founder of
              StrokeVision, and former NCAA Division I tennis player.
            </p>
            <p>
              My professional work focuses on maintaining the reliability of
              large-scale GPU computing environments that power AI workloads. I
              work across Linux systems, Kubernetes, networking, and hardware
              to diagnose and resolve infrastructure issues.
            </p>
            <p>
              Outside of work, I&rsquo;m building StrokeVision, an AI-powered
              tennis coaching platform that combines computer vision with my
              experience as a competitive athlete.
            </p>
            <p>
              The discipline, resilience, and attention to detail I developed
              through competitive tennis continue to shape how I approach
              engineering, entrepreneurship, and personal growth.
            </p>
          </div>
        </FadeIn>

        <AboutCards />
      </div>
    </section>
  );
}
