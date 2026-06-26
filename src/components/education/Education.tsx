'use client'

import { FadeUp, Tag } from '@/components/shared'
import { Container } from '@/components/layout/Container'
import { education, certifications, currentlyLearning } from '@/data'
import { GraduationCap, Award } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="bg-white py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted">
                Education
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
                A Foundation<br />for Continuous Learning
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 text-sm text-text-secondary leading-relaxed max-w-md">
                Formal education provided the foundation, but real growth comes from building, breaking, and rebuilding software.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <FadeUp>
              <div className="rounded-2xl border border-light-border bg-secondary/30 p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-light-border bg-white">
                    <GraduationCap className="h-6 w-6 text-text-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-text-primary">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">{education.university}</p>
                    <p className="mt-1 text-xs text-text-muted">{education.years} · {education.status}</p>
                    <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                      {education.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted mb-4">
                  Certifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-center gap-3 rounded-xl border border-light-border bg-white p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-light-border bg-secondary/30">
                        <Award className="h-5 w-5 text-text-muted" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{cert.title}</p>
                        <p className="text-xs text-text-muted">{cert.provider} · {cert.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted mb-4">
                  Currently Exploring
                </h3>
                <div className="flex flex-wrap gap-2">
                  {currentlyLearning.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  )
}
