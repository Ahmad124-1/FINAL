'use client'

import { FadeUp, Tag } from '@/components/shared'
import { Container } from '@/components/layout/Container'
import { Mail, Github, Linkedin } from 'lucide-react'
import { socials } from '@/data'

export default function Contact() {
  return (
    <section id="contact" className="bg-secondary py-24 md:py-32 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted">
                Contact
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
                Let&apos;s Build Something Meaningful
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 text-sm text-text-secondary leading-relaxed max-w-md">
                Whether you&apos;re hiring for a software engineering role, building an AI product, or simply looking for someone who enjoys solving technical challenges, I&apos;d be happy to connect.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="mt-8">
                <h3 className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted mb-3">
                  Available for
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Graduate Software Engineer Roles', 'Full Stack Development', 'AI Applications', 'Backend APIs', 'Technical Consulting'].map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={0.4}>
              <div className="mt-8 space-y-3">
                {socials.map((social) => {
                  const Icon = social.icon === 'Github' ? Github : social.icon === 'Linkedin' ? Linkedin : Mail
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      className="flex items-center gap-3 rounded-lg border border-light-border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 group"
                    >
                      <Icon className="h-4 w-4 text-text-muted transition-colors duration-200 group-hover:text-text-primary" />
                      <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                        {social.platform}
                      </span>
                    </a>
                  )
                })}
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-text-muted" htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      className="h-12 rounded-lg border border-light-border bg-white px-4 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-text-muted" htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      className="h-12 rounded-lg border border-light-border bg-white px-4 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-muted" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={6}
                    className="rounded-lg border border-light-border bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-text-primary px-8 py-3.5 text-sm font-medium text-background transition-all duration-200 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5"
                  >
                    Send Message
                  </button>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-lg border border-light-border px-8 py-3.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-text-primary/20 hover:-translate-y-0.5"
                  >
                    View GitHub
                  </a>
                </div>
              </form>
            </FadeUp>
          </div>
        </div>

        <FadeUp delay={0.5} className="mt-16 md:mt-24">
          <div className="rounded-2xl border border-light-border bg-white p-6 md:p-8">
            <p className="text-sm md:text-base text-text-secondary leading-relaxed italic">
              &ldquo;Good software isn&apos;t just code that works—it&apos;s code that&apos;s understandable, maintainable, and built with intention.&rdquo;
            </p>
          </div>
        </FadeUp>
      </Container>
    </section>
  )
}
