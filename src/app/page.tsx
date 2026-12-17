import { Hero } from "@/components/sections/hero";
import { StoryVideo } from "@/components/sections/story-video";
import { RecruiterTLDR } from "@/components/sections/recruiter-tldr";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { Education } from "@/components/sections/education";
import { ContactHome } from "@/components/sections/contact-home";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <StoryVideo />
      <RecruiterTLDR />
      <Experience />
      <FeaturedProjects />
      <SkillsGrid />
      <Education />
      <ContactHome />
    </>
  );
}
