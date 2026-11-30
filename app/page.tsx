import { HeroSection } from "@/components/hero"
import { FeaturedProjectsSection } from "@/components/projects"
import { TechnicalSkillsSection, ToolsSection } from "@/components/skills"
import { AboutSection } from "@/components/about"
import { ContactSection } from "@/components/contact"

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <TechnicalSkillsSection />
      <ToolsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
