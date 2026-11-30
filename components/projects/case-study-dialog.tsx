"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog"
import { TechPill } from "./tech-pill"
import type { Project } from "@/lib/projects-config"
import { ExternalLink, X } from "lucide-react"

export interface CaseStudyDialogProps {
  project: Project
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

export function CaseStudyDialog({
  project,
  open,
  onOpenChange,
  trigger,
}: CaseStudyDialogProps) {
  const { caseStudy, liveUrl: projectLiveUrl, githubUrl: projectGithubUrl } = project
  const liveUrl = caseStudy.liveUrl || projectLiveUrl
  const githubUrl = caseStudy.githubUrl || projectGithubUrl
  const highlights = caseStudy.highlights || caseStudy.solution || []
  const techStack = caseStudy.techStack || project.techStack

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-2xl w-[94vw] max-h-[88vh] bg-card border border-border rounded-2xl shadow-xl p-0 gap-0 overflow-hidden flex flex-col z-50"
      >
        {/* Modal Header */}
        <DialogHeader className="flex flex-row items-start justify-between p-6 sm:p-7 border-b border-border bg-muted/40 text-left">
          <div className="space-y-1.5 pr-4">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-secondary text-primary border border-border">
              {caseStudy.category || project.category}
            </span>
            <DialogTitle className="text-2xl font-heading font-extrabold text-card-foreground tracking-tight">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-muted-foreground">
              {caseStudy.tagline || project.tagline || project.shortDescription}
            </DialogDescription>
          </div>

          <DialogClose
            render={
              <button
                type="button"
                aria-label="Close dialog"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card cursor-pointer"
              />
            }
          >
            <X className="size-5" aria-hidden="true" />
          </DialogClose>
        </DialogHeader>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6 text-left">
          {/* Key Metrics Grid */}
          {caseStudy.metrics && caseStudy.metrics.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Impact & Measurable Metrics
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {caseStudy.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-4 bg-muted/50 border border-border text-center"
                  >
                    <div className="text-2xl font-bold text-primary font-mono tabular-nums">
                      {metric.value}
                    </div>
                    <div className="text-xs font-medium text-muted-foreground mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Project Overview */}
          {caseStudy.overview && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Executive Overview
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/90">
                {caseStudy.overview}
              </p>
            </div>
          )}

          {/* Problem Statement */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              The Challenge & Problem
            </h4>
            <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/90">
              {caseStudy.problem}
            </p>
          </div>

          {/* Architecture Highlights & Solution */}
          {highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Architecture Highlights & Solution
              </h4>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-foreground/90">
                {highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="size-1.5 rounded-full bg-primary mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Tech Stack */}
          {techStack && techStack.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                Full Technology Stack
              </h4>
              <div className="flex flex-wrap gap-1.5" aria-label="Project technologies">
                {techStack.map((tech) => (
                  <TechPill key={tech} name={tech} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions Footer */}
        <div className="p-5 sm:p-6 bg-muted/40 border-t border-border flex flex-wrap items-center justify-between gap-3 mt-auto">
          <div className="flex flex-wrap items-center gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs uppercase tracking-wider transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card cursor-pointer"
                aria-label={`Open ${project.title} live demo (opens in new tab)`}
              >
                <span>Live Demo</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-border bg-card text-foreground font-bold text-xs uppercase tracking-wider hover:bg-muted transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
              >
                <GitHubIcon className="size-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          <DialogClose
            render={
              <button
                type="button"
                className="text-xs font-semibold text-muted-foreground hover:text-foreground px-3 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card cursor-pointer"
              />
            }
          >
            Dismiss
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
