import type { Metadata } from "next"
import { ProjectsPageView } from "@/components/projects"
import { featuredProjects } from "@/lib/projects-config"

export const metadata: Metadata = {
  title: "Projects | Abel Palero",
  description: "Selected engineering work focused on speed and clarity.",
}

export default function ProjectsPage() {
  return <ProjectsPageView projects={featuredProjects} />
}
