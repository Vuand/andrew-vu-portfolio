import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Lock } from "lucide-react";
import { PROJECTS, getContentTypeLabel } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion-wrapper";
import { getTagVariant } from "@/lib/tag-variants";
import { cn } from "@/lib/utils";
import { ProjectCardVisual } from "@/components/projects/project-card-visual";

// Explicit slugs rather than PROJECTS.slice(0, 3): the slice silently
// depended on the software entries staying first in the array, which stopped
// being obvious once security casework was appended.
//
// The forensic examination is here because the home page previously showed
// only software while its own meta description promised digital forensics —
// a security recruiter arriving from the resume had to reach /security before
// seeing any security work at all. It sits last so the software ordering is
// unchanged for anyone reading left to right.
//
// StrokeVision is not in this list: it has the full-width card above it.
const FEATURED_SLUGS = [
  "sponsorhub",
  "home-assistant-ai",
  "insider-threat-forensic-examination",
];
const featured = FEATURED_SLUGS.map((slug) =>
  PROJECTS.find((p) => p.slug === slug)
).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

/**
 * StrokeVision, at full width. The product sells itself better than a logo
 * does, so this card shows three real screens instead of the 160px thumbnail
 * the other projects get.
 */
function Flagship() {
  const project = PROJECTS.find((p) => p.slug === "stroke-vision");
  if (!project) return null;
  const site = project.links?.[0];

  return (
    <Card className="relative grid overflow-hidden p-0 lg:grid-cols-2">
      <div className="flex flex-col justify-center p-7 lg:p-10">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} size="sm" variant={getTagVariant(tag)}>
              {tag}
            </Badge>
          ))}
          <Badge size="sm" variant="warning">
            Confidential
          </Badge>
        </div>
        <h3 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-sm leading-snug text-muted-foreground">
          Founder &amp; Engineer<span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">{project.period}</span>
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <p className="mt-4 text-base font-medium text-foreground">
          Now in internal TestFlight testing, starting with the forehand.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* after:inset-0 makes the whole card open the case study; the
              second link sits above that layer so it keeps its own target. */}
          <Link
            href={`/projects/${project.slug}`}
            className={cn(
              buttonVariants({ variant: "primary" }),
              "after:absolute after:inset-0"
            )}
          >
            Read case study <ArrowRight className="h-4 w-4" />
          </Link>
          {site && (
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-base font-medium text-accent hover:underline"
            >
              {site.label} <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      {/* Widths are set so all three screens fit the panel at each size;
          on phones they are a share of it. */}
      <div className="flex items-center justify-center overflow-hidden bg-muted/50 py-8 lg:py-12">
        <PhoneScreen
          src="/strokevision-onboarding-1.png"
          alt="StrokeVision recording screen: film one forehand from the side"
          className="w-[33%] sm:w-36 lg:w-40 xl:w-44"
        />
        <PhoneScreen
          src="/strokevision-stroke-index.png"
          alt="StrokeVision analysis screen: tracked joints and swing path, elbow angle for each stroke, and coaching notes"
          className="z-10 -mx-[7%] w-[42%] shadow-2xl sm:-mx-6 sm:w-44 lg:w-52 xl:w-56"
        />
        <PhoneScreen
          src="/strokevision-onboarding-3.png"
          alt="StrokeVision comparison screen: a player's form overlaid on a pro reference"
          className="w-[33%] sm:w-36 lg:w-40 xl:w-44"
        />
      </div>
    </Card>
  );
}

function PhoneScreen({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] shrink-0 overflow-hidden rounded-2xl border-4 border-neutral-800 bg-neutral-800 shadow-lg sm:rounded-3xl",
        className
      )}
    >
      {/* Scaled up slightly: the captures have a hairline of device edge. */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="224px"
        className="scale-[1.02] object-cover object-top"
      />
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-14 md:py-20 bg-muted/30" aria-label="Featured projects">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Featured Projects"
          title="Selected Work"
          description="Systems I designed and shipped, and systems I examined."
        />

        <FadeIn className="mb-6">
          <Flagship />
        </FadeIn>

        {/* Project cards */}
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem
              key={project.slug}
              className="sm:last:col-span-2 lg:last:col-span-1"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block h-full"
              >
                <Card className="flex h-full flex-col justify-between">
                  <div className="relative mb-4 aspect-[2/1] max-h-48 w-full overflow-hidden rounded-lg bg-muted/50">
                    {project.cardVisual ? (
                      <ProjectCardVisual
                        visual={project.cardVisual}
                        label={`${project.title} — diagram`}
                      />
                    ) : project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className={
                          project.imageFit === "contain"
                            ? "object-contain p-5"
                            : "object-cover object-top"
                        }
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center font-mono text-xs text-muted-foreground">
                        {project.confidential ? (
                          <span className="flex items-center gap-1.5">
                            <Lock className="h-3.5 w-3.5" /> confidential
                          </span>
                        ) : (
                          "[screenshot]"
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} size="sm" variant={getTagVariant(tag)}>
                          {tag}
                        </Badge>
                      ))}
                      {project.confidential && (
                        <Badge size="sm" variant="warning">
                          Confidential
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold leading-snug text-foreground">
                      {project.title}
                    </h3>
                    {project.context && (
                      <p className="mt-1.5 font-mono text-xs leading-snug text-muted-foreground">
                        {project.context}
                      </p>
                    )}
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                    Read {getContentTypeLabel(project).toLowerCase()}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className={buttonVariants({ variant: "secondary" })}
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
