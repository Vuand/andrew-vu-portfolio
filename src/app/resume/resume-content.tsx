"use client";

import { Mail, ExternalLink, MapPin, GraduationCap, Briefcase, Trophy, Heart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { SITE_CONFIG } from "@/lib/constants";

export function ResumeContent() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          label="// resume"
          title="Andrew Vu"
          description="AI Infrastructure Engineer &middot; Founder of StrokeVision"
          as="h1"
        />

        {/* This page is the public resume. PDFs go out by request, so contact
            details are never sitting in a public file. */}
        <FadeIn>
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Resume%20request`}
              className={buttonVariants({ variant: "accent" })}
            >
              <Mail className="h-4 w-4" />
              Request PDF Resume
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              LinkedIn <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </FadeIn>

        {/* Experience */}
        <FadeIn>
          <ResumeSection title="Experience" icon={Briefcase}>
            <ResumeEntry
              title={SITE_CONFIG.jobTitle}
              period="2026 – Present"
              badges={[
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
              ]}
            >
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Maintain large-scale GPU infrastructure supporting AI
                  workloads.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Diagnose hardware, networking, storage and system-level
                  failures.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Monitor infrastructure performance and improve system
                  reliability.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Validate compute resources before returning them to
                  production.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Collaborate with engineering teams to maintain production
                  system health and performance.
                </li>
              </ul>
            </ResumeEntry>

            <ResumeEntry
              title="Founder & Engineer"
              subtitle="StrokeVision (Early-Stage Startup)"
              location="Remote"
              period="Jan 2026 – Present"
              link={{ label: "strokevision.app", href: "https://strokevision.app" }}
              badges={[
                "React Native (Expo)",
                "TypeScript",
                "Python",
                "FastAPI",
                "PostgreSQL",
                "AWS S3",
                "Computer Vision",
                "Secure API Handling",
              ]}
            >
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Designed the app&apos;s security model: scoped each user&apos;s
                  uploaded videos to that user in cloud storage (AWS S3),
                  validated and constrained actions before execution, and
                  flagged low-confidence inputs instead of guessing.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Built the iOS app (React Native/Expo) on a Python/FastAPI
                  backend with secure API handling and input validation across
                  the client&ndash;server boundary; async pose-estimation
                  pipeline runs in a background worker pool. Now in internal
                  TestFlight testing.
                </li>
              </ul>
            </ResumeEntry>

            <ResumeEntry
              title="Software Engineer (Freelance)"
              subtitle="Gresham United Methodist Church"
              location="Gresham, OR"
              period="Sep 2025 – Dec 2025"
              badges={["Framer", "HTML/CSS/JS", "PayPal API", "DNS"]}
            >
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Built component-based web architecture in Framer with custom
                  reusable UI components
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Led Wix → Framer migration — domain transfer, DNS config,
                  and email continuity to minimize downtime
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Built structured content models and data-driven templates for
                  scalable content management
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Integrated secure PayPal payments; optimized mobile
                  responsiveness and ADA accessibility
                </li>
              </ul>
            </ResumeEntry>

            <ResumeEntry
              title="Software Engineer (Intern)"
              subtitle="Wholistic Peace Institute"
              location="Lake Oswego, OR"
              period="Jun 2025 – Aug 2025"
              badges={[
                "WordPress",
                "PayPal/Stripe API",
                "Google Books API",
                "PHP",
              ]}
            >
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Sole developer — designed, built, and maintained org website
                  end-to-end
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Built API-driven digital library checkout system using Google
                  Books API
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Integrated PayPal + Stripe for secure payment processing
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Managed full infrastructure on Bluehost — server config,
                  performance, reliability
                </li>
              </ul>
            </ResumeEntry>

            <ResumeEntry
              title="Tennis Coach"
              subtitle="Nike Tennis — Pepperdine University"
              location="Malibu, CA"
              period="Jun 2024 – Sep 2024"
            >
              <p className="mt-2 text-sm text-muted-foreground">
                Coached youth and adult athletes. Designed customized training
                programs, managed logistics, and maintained safety standards.
              </p>
            </ResumeEntry>
          </ResumeSection>
        </FadeIn>

        {/* Education */}
        <FadeIn>
          <ResumeSection title="Education" icon={GraduationCap}>
            <ResumeEntry
              title="Oregon State University"
              subtitle="BS Computer Science + Cybersecurity Certificate"
              location="Corvallis, Oregon"
              period="Sep 2022 – Jun 2026"
              badges={["GPA: 3.51", "Cum Laude", "Dean's List"]}
            >
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">Senior Capstone:</strong>{" "}
                AI-Powered Home Assistant Integration — converting natural
                language to validated smart-home actions via GPT-4o with secure
                execution pipeline.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">Key Coursework:</strong>{" "}
                Data Structures & Algorithms, Advanced Web Dev, Cloud App Dev,
                Network Security, Digital Forensics, Cryptography, Defense
                Against the Dark Arts (Enterprise Defense), Security
                Governance, AI, Parallel Programming
              </p>
            </ResumeEntry>

            <ResumeEntry
              title="Portland State University"
              subtitle="BS Computer Science (transferred)"
              location="Portland, Oregon"
              period="Sep 2020 – Jun 2022"
            >
              <p className="mt-2 text-sm text-muted-foreground">
                Completed CS prerequisite coursework before transferring to
                Oregon State.
              </p>
            </ResumeEntry>
          </ResumeSection>
        </FadeIn>

        {/* Achievements */}
        <FadeIn>
          <ResumeSection title="Achievements & Leadership" icon={Trophy}>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                NCAA Division I Men&apos;s Tennis Team — Portland State
                University
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Student Ambassador — Oregon State University
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Multiple USTA Junior Championship trophies
              </li>
            </ul>
          </ResumeSection>
        </FadeIn>

        {/* Volunteer */}
        <FadeIn>
          <ResumeSection title="Volunteer" icon={Heart}>
            <ResumeEntry
              title="Elderly Care Volunteer"
              subtitle="Meals on Wheels Association of America"
              location="Beaverton, OR"
              period="Jun 2015 – Sep 2018"
            >
              <p className="mt-2 text-sm text-muted-foreground">
                Assisted elderly and disabled veterans with meal service and
                delivery. Maintained supportive, clean environment.
              </p>
            </ResumeEntry>
          </ResumeSection>
        </FadeIn>

      </div>
    </div>
  );
}

function ResumeSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-foreground">
        <Icon className="h-6 w-6 text-accent" />
        {title}
      </h2>
      <div className="space-y-8">{children}</div>
    </section>
  );
}

function ResumeEntry({
  title,
  subtitle,
  location,
  period,
  badges,
  link,
  children,
}: {
  title: string;
  subtitle?: string;
  location?: string;
  period: string;
  badges?: string[];
  link?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <div className="relative border-l-2 border-border pl-6">
      <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-accent" />
      <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <span className="font-mono text-xs text-muted-foreground">
          {period}
        </span>
      </div>
      {subtitle && (
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      )}
      {location && (
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {location}
        </p>
      )}
      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-2 inline-flex items-center gap-2 rounded-full bg-accent-solid px-3.5 py-1.5 text-xs font-semibold text-accent-foreground shadow-sm shadow-accent/30 transition-all duration-200 hover:shadow-md hover:shadow-accent/40 hover:brightness-110 active:scale-[0.98]"
        >
          Visit {link.label}
          <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
      {badges && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {badges.map((b) => (
            <Badge key={b} variant="default">
              {b}
            </Badge>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}
