import Link from "next/link";
import { ArrowRight, MapPin, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { SITE_CONFIG } from "@/lib/constants";

interface Role {
  title: string;
  company?: string;
  location?: string;
  period: string;
  tech: string[];
  bullets: string[];
  link?: { label: string; href: string };
}

const roles: Role[] = [
  {
    title: SITE_CONFIG.jobTitle,
    period: "2026 – Present",
    tech: [
      "Linux",
      "Kubernetes",
      "Python",
      "Bash",
      "Grafana",
      "Prometheus",
      "HPC",
      "Networking",
      "Cloud Infrastructure",
      "Systems Reliability",
    ],
    bullets: [
      "Maintain large-scale GPU infrastructure supporting AI workloads.",
      "Diagnose hardware, networking, storage and system-level failures.",
      "Monitor infrastructure performance and improve system reliability.",
      "Validate compute resources before returning them to production.",
      "Collaborate with engineering teams to maintain production system health and performance.",
    ],
  },
  {
    title: "Founder & Engineer",
    company: "StrokeVision (Early-Stage Startup)",
    location: "Remote",
    period: "Jan 2026 – Present",
    link: { label: "strokevision.app", href: "https://strokevision.app" },
    tech: [
      "React Native (Expo)",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "AWS S3",
      "Computer Vision",
      "Secure API Handling",
    ],
    bullets: [
      "Designed the app's security model: scoped each user's uploaded videos to that user in cloud storage (AWS S3), validated and constrained actions before execution, and flagged low-confidence inputs instead of guessing.",
      "Built the iOS app (React Native/Expo) on a Python/FastAPI backend with secure API handling and input validation across the client–server boundary; async pose-estimation pipeline runs in a background worker pool. Now in internal TestFlight testing.",
    ],
  },
  {
    title: "Software Engineer (Freelance)",
    company: "Gresham United Methodist Church",
    location: "Gresham, OR",
    period: "Sep 2025 – Dec 2025",
    tech: ["Framer", "HTML/CSS/JS", "PayPal API", "DNS"],
    bullets: [
      "Architected component-based web system in Framer with custom HTML/CSS/JS reusable components, reducing content update time for non-technical staff",
      "Led Wix → Framer migration — planned the domain transfer, DNS configuration, and email continuity to minimize downtime and avoid data loss during cutover",
      "Built structured content models (events, leadership, programs) as data-driven templates for scalable CMS management",
      "Integrated secure PayPal payment processing; enforced mobile responsiveness and ADA accessibility across all pages",
    ],
  },
  {
    title: "Software Engineer (Intern)",
    company: "Wholistic Peace Institute",
    location: "Lake Oswego, OR",
    period: "Jun 2025 – Aug 2025",
    tech: ["WordPress", "PayPal/Stripe API", "Google Books API", "PHP", "Bluehost"],
    bullets: [
      "Sole developer — designed, built, and maintained full organizational website end-to-end, from frontend to server infrastructure",
      "Built API-driven digital library checkout system using Google Books API with custom AJAX-style JS interactions and session management",
      "Integrated PCI-compliant payment processing via PayPal and Stripe APIs for donations and product sales",
      "Managed Bluehost infrastructure — server configuration, performance optimization, and reliability monitoring",
      "Delivered scalable CMS workflow enabling nonprofit staff to manage content independently post-handoff",
    ],
  },
  {
    title: "Tennis Coach",
    company: "Nike Tennis — Pepperdine University",
    location: "Malibu, CA",
    period: "Jun 2024 – Sep 2024",
    tech: [],
    bullets: [
      "Designed individualized training programs for youth and adult athletes across skill levels",
      "Managed multi-session logistics, safety protocols, and cross-team coordination",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20" aria-label="Work experience">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Professional Experience"
          title="Where I've Worked"
          align="left"
        />

        <div className="space-y-10">
          {roles.map((role, i) => (
            <FadeIn key={`${role.title} ${role.period}`} delay={i * 0.05}>
              <div className="relative border-l-2 border-border pl-8">
                <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-accent bg-background" />

                <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <span className="font-mono text-sm text-muted-foreground">
                    {role.period}
                  </span>
                </div>

                {role.company && (
                  <p className="text-base font-medium text-accent">
                    {role.company}
                  </p>
                )}
                {role.location && (
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {role.location}
                  </p>
                )}

                {role.link && (
                  <a
                    href={role.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex items-center gap-2 rounded-full bg-accent-solid px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm shadow-accent/30 transition-all duration-200 hover:shadow-md hover:shadow-accent/40 hover:brightness-110 active:scale-[0.98]"
                  >
                    Visit {role.link.label}
                    <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                )}

                {role.tech.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {role.tech.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}

                <ul className="mt-4 space-y-2">
                  {role.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-base text-muted-foreground leading-relaxed"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-10">
            <Link
              href="/resume"
              className={buttonVariants({ variant: "secondary" })}
            >
              View Full Resume <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
