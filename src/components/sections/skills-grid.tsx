"use client";

import { useState } from "react";
import {
  INFRASTRUCTURE_SKILLS,
  SECURITY_SKILLS,
  SOFTWARE_SKILLS,
} from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion-wrapper";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "infrastructure", label: "Infrastructure", groups: INFRASTRUCTURE_SKILLS },
  { id: "software", label: "Software", groups: SOFTWARE_SKILLS },
  { id: "security", label: "Cybersecurity", groups: SECURITY_SKILLS },
] as const;

export function SkillsGrid() {
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);

  return (
    <section
      id="skills"
      className="py-14 md:py-20"
      aria-label="Technical skills"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Technical Expertise"
          title="Tools & Technologies"
          description="What I work with across infrastructure, software, and security."
        />

        {/* Tab toggle */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Skill category"
            className="inline-flex flex-wrap justify-center rounded-lg border border-border bg-card p-1"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                id={`skills-tab-${tab.id}`}
                aria-selected={tab === active}
                aria-controls="skills-panel"
                onClick={() => setActive(tab)}
                className={cn(
                  "rounded-md px-2 py-2.5 text-xs min-[360px]:text-sm font-medium transition-colors cursor-pointer sm:px-6 sm:text-base",
                  tab === active
                    ? "bg-accent-solid text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${active.id}`}
        >
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" key={active.id}>
          {active.groups.map((cat) => (
            <StaggerItem key={cat.name}>
              <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30 h-full">
                <h3 className="mb-3 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
                  {cat.name}
                </h3>
                <ul className="space-y-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-base text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </div>
    </section>
  );
}
