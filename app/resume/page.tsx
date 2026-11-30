import type { Metadata } from "next"
import { ResumePageView } from "@/components/resume"
import { resumeConfig } from "@/lib/resume-config"

export const metadata: Metadata = {
  title: "Resume",
  description: resumeConfig.professionalProfile,
}

export default function ResumePage() {
  return <ResumePageView config={resumeConfig} />
}
