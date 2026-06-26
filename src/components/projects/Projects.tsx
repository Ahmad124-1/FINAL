'use client'

import { FadeUp, Tag } from '@/components/shared'
import { Container } from '@/components/layout/Container'
import { projects } from '@/data'
import type { Project } from '@/types'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isReversed = index % 2 === 1

  return (
    <div className="rounded-2xl border border-light-border bg-white p-6 md:p-8 transition-all duration-300 hover:border-text-primary/10 hover:shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className={`md:col-span-7 ${isReversed ? 'md:order-2' : ''}`}>
          <FadeUp>
            <span className="inline-block rounded-full border border-light-border bg-secondary/50 px-3 py-1 text-xs font-medium text-text-muted mb-4">
              {project.category}
            </span>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
              {project.title}
            </h3>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed">
              {project.overview}
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </FadeUp>
          {project.engineeringDecisions && (
            <FadeUp delay={0.2}>
              <div className="mt-6">
                <h4 className="text-xs font-medium uppercase tracking-widest text-text-muted mb-3">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="text-sm text-text-secondary flex items-start gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-text-primary/20" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )}
          <FadeUp delay={0.25}>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 rounded-lg bg-text-primary px-6 py-3 text-sm font-medium text-background transition-all duration-200 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5"
                >
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center gap-2 rounded-lg border border-light-border px-6 py-3 text-sm font-medium text-text-primary transition-all duration-200 hover:border-text-primary/20 hover:-translate-y-0.5"
                >
                  GitHub
                </a>
              )}
            </div>
          </FadeUp>
        </div>
        <div className={`md:col-span-5 ${isReversed ? 'md:order-1' : ''}`}>
          <div className="rounded-xl border border-light-border bg-secondary/30 h-48 md:h-full min-h-[200px] flex items-center justify-center">
            <span className="font-display text-4xl font-bold text-text-primary/10 select-none">
              {String(project.id).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-background py-24 md:py-32">
      <Container>
        <div className="mb-16 md:mb-24">
          <FadeUp>
            <span className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted">
              Projects
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary">
              Selected Work
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed">
              Every project has been an opportunity to solve a different kind of problem—from AI-powered assistants and backend systems to responsive web applications and production-ready APIs.
            </p>
          </FadeUp>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
