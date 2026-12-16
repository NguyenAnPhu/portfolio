import { CertificatesSection } from "@/components/certificates/CertificatesSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { EducationSection } from "@/components/Introduction/EducationSection";
import { IntroductionSection } from "@/components/Introduction/IntroductionSection";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { EpilogueSection } from "@/components/layout/EpilogueSection";
import { FloatingContactBar } from "@/components/layout/FloatingContactBar";
import { StoryProgressRail } from "@/components/layout/StoryProgressRail";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { siteConfig } from "@/config/site";

export const revalidate = 3600;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: `${siteConfig.url}/`,
  jobTitle: "Full-Stack Developer",
  description: siteConfig.description,
  email: "anphu12t2@gmail.com",
  sameAs: [siteConfig.links.github, siteConfig.links.facebook],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Zalo Mini App",
    "PHP",
    "NestJS",
    "PostgreSQL",
    "Docker",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <AnimatedBackground />
      <StoryProgressRail />
      <FloatingContactBar />
      <main className="relative z-10 flex min-h-screen flex-col">
        <IntroductionSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificatesSection />
      </main>
      <EpilogueSection />
    </>
  );
}
