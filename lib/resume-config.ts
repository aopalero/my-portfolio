export type CoreTechnicalSkillIcon =
  | "Layers"
  | "Code2"
  | "GitBranch"
  | "Database"

export interface CoreTechnicalSkill {
  id: string
  index: string
  title: string
  icon: CoreTechnicalSkillIcon
}

export interface WorkExperienceItem {
  id: string
  index: string
  role: string
  organization: string
}

export interface CertificationItem {
  id: string
  title: string
  issuerLabel?: string
}

export interface ResumeConfig {
  name: string
  role: string
  email?: string
  github?: {
    label: string
    href: string
  }
  professionalProfile: string
  workExperience: WorkExperienceItem[]
  certifications: CertificationItem[]
  technicalSkills: CoreTechnicalSkill[]
}

export const coreTechnicalSkills: CoreTechnicalSkill[] = [
  {
    id: "full-stack-web-development",
    index: "01",
    title: "Full-Stack Web Development",
    icon: "Layers",
  },
  {
    id: "software-development",
    index: "02",
    title: "Software Development",
    icon: "Code2",
  },
  {
    id: "systems-analysis",
    index: "03",
    title: "Systems Analysis",
    icon: "GitBranch",
  },
  {
    id: "database-management",
    index: "04",
    title: "Database Management",
    icon: "Database",
  },
]

export const resumeConfig: ResumeConfig = {
  name: "Abel Palero",
  role: "Full-Stack Developer",
  email: "aopalero@gmail.com",
  github: {
    label: "github.com/aopalero",
    href: "https://github.com/aopalero",
  },
  professionalProfile:
    "Experienced in software development, systems analysis, database management, and building efficient web-based applications.",
  workExperience: [
    {
      id: "dswd-full-stack-web-developer",
      index: "01",
      role: "Full-Stack Web Developer",
      organization: "Department of Social Welfare and Development (DSWD)",
    },
    {
      id: "naza-junior-web-developer",
      index: "02",
      role: "Junior Web Developer",
      organization: "NAZA IT Services",
    },
  ],
  certifications: [
    {
      id: "web-development-nc-iii-tesda",
      title: "Web Development NC III – TESDA",
      issuerLabel: "NATIONAL CERTIFICATE",
    },
  ],
  technicalSkills: coreTechnicalSkills,
}
