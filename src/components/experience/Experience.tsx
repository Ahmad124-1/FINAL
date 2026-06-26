'use client'

import { FadeUp, StaggerContainer, StaggerItem } from '@/components/shared/FadeUp'
import { Container } from '@/components/layout/Container'
import { experiences } from '@/data'

export default function Experience() {
  return (
    <section id="experience" className="bg-secondary py-24 md:py-32">
      <Container>
        <FadeUp>
          <span className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted">
            Experience
          </span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
            Where I&apos;ve Built<br />and Learned
          </h2>
        </FadeUp>

        <div className="mt-16 lg:mt-24">
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-light-border md:-translate-x-px" />

            <StaggerContainer className="flex flex-col gap-12 md:gap-16">
              {experiences.map((exp, i) => (
                <StaggerItem key={i} delay={i * 0.15}>
                  <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                      <div className="inline-flex items-center gap-3 md:justify-end">
                        <span className="hidden md:block h-2 w-2 rounded-full bg-light-border md:absolute md:-right-[9px] top-1" />
                        <h3 className="font-display text-xl font-semibold text-text-primary">
                          {exp.title}
                        </h3>
                      </div>
                    </div>
                    <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                      <div className="inline-flex items-center gap-3">
                        <span className="md:hidden absolute left-[13px] top-1 h-2 w-2 rounded-full bg-light-border" />
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                      {exp.highlights && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.highlights.map((h) => (
                            <span
                              key={h}
                              className="rounded-full border border-light-border bg-white px-3 py-1 text-xs font-medium text-text-secondary"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                      {exp.workedWith && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.workedWith.map((w) => (
                            <span
                              key={w}
                              className="rounded-full border border-light-border bg-white px-3 py-1 text-xs font-medium text-text-secondary"
                            >
                              {w}
                            </span>
                          ))}
                        </div>
                      )}
                      {exp.mention && (
                        <p className="mt-3 text-xs text-text-muted">
                          Notable project: <span className="text-text-secondary">{exp.mention}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        <FadeUp delay={0.3} className="mt-20 md:mt-28">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { value: '10+', label: 'Projects Built' },
              { value: '20+', label: 'Endpoints Developed' },
              { value: '15+', label: 'Technologies Used' },
              { value: 'Continuous', label: 'Growth Mindset' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-light-border bg-white p-6 text-center">
                <div className="font-display text-3xl font-bold text-text-primary">{stat.value}</div>
                <div className="mt-1 text-xs text-text-muted uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  )
}
