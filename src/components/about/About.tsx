'use client'

import { FadeUp } from '@/components/shared/FadeUp'
import { Container } from '@/components/layout/Container'

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <FadeUp>
              <span className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted">
                About
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary max-w-[420px]">
                Engineering with curiosity.<br />
                Building with purpose.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 text-sm text-text-secondary leading-relaxed max-w-md">
                I enjoy building software that balances clean engineering with practical usability.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-8">
            <FadeUp>
              <p className="text-base md:text-lg text-text-secondary leading-relaxed">
                I&apos;m Muhammad Ahmad Zeeshan, a Software Engineering graduate with a deep interest in Full Stack
                Development, Artificial Intelligence, and Backend Systems. Software engineering, to me, is more
                than writing code, it&apos;s about communication, problem solving, architecture, and a commitment to
                continuous improvement.
              </p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-base md:text-lg text-text-secondary leading-relaxed">
                I enjoy working across the entire stack. Over time I&apos;ve built applications with React, Next.js,
                Node.js, Python, and FastAPI. I&apos;ve designed and integrated REST APIs, worked with authentication
                systems, connected to databases, and deployed applications to production. Learning multiple
                technologies has helped me understand how modern software is designed from frontend to
                infrastructure.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-base md:text-lg text-text-secondary leading-relaxed">
                My interest in Artificial Intelligence keeps growing. From Large Language Models to automation
                and developer tools, I&apos;m constantly exploring how intelligent systems can solve real problems.
                Software changes quickly, so I focus on understanding fundamentals—adapting to new tools
                comes naturally.
              </p>
            </FadeUp>

            <FadeUp delay={0.3} className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-light-border bg-secondary/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 hover:shadow-md">
                  <h3 className="font-display text-lg font-semibold text-text-primary">Full Stack Development</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    Building scalable frontend and backend applications using modern JavaScript and Python ecosystems.
                  </p>
                </div>
                <div className="rounded-2xl border border-light-border bg-secondary/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 hover:shadow-md">
                  <h3 className="font-display text-lg font-semibold text-text-primary">Artificial Intelligence</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    Exploring LLMs, intelligent assistants, automation and machine learning powered applications.
                  </p>
                </div>
                <div className="rounded-2xl border border-light-border bg-secondary/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 hover:shadow-md">
                  <h3 className="font-display text-lg font-semibold text-text-primary">Problem Solving</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    Breaking complex engineering challenges into reliable and maintainable software solutions.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  )
}
