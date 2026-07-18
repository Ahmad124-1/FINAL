'use client'

import { useEffect, useMemo, useState } from 'react'
import { FadeUp, Tag } from '@/components/shared'
import { Container } from '@/components/layout/Container'
import { Mail, Github, Linkedin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { socials } from '@/data'
import { submitContactForm, validateContactForm, type ContactFormValues } from '@/lib/contact'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '',
  cfTurnstileResponse: '',
}

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
    if (!siteKey) return

    const scriptId = 'cf-turnstile-script'
    if (document.getElementById(scriptId)) return

    const script = document.createElement('script')
    script.id = scriptId
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    script.async = true
    script.defer = true
    document.body.appendChild(script)

    return () => {
      const existing = document.getElementById(scriptId)
      if (existing) existing.remove()
    }
  }, [])

  const turnstileEnabled = useMemo(() => Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY), [])

  const updateField = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((current) => ({ ...current, [field]: nextValue }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus('idle')
    setMessage('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (submitted || status === 'loading') {
      return
    }

    const { errors: validationErrors, isValid } = validateContactForm(values)
    setErrors(validationErrors)

    if (!isValid) {
      setStatus('error')
      setMessage('Please fix the highlighted fields and try again.')
      return
    }

    setStatus('loading')
    setMessage('')
    setSubmitted(true)

    try {
      const submissionValues = turnstileEnabled
        ? {
            ...values,
            cfTurnstileResponse: (window as typeof window & { turnstile?: { getResponse: () => string; reset: () => void } }).turnstile?.getResponse?.() || '',
          }
        : values

      if (turnstileEnabled && !submissionValues.cfTurnstileResponse) {
        setStatus('error')
        setMessage('Please complete the spam verification challenge.')
        setSubmitted(false)
        return
      }

      await submitContactForm(submissionValues)
      setStatus('success')
      setMessage('Thanks! Your message has been received and I will reply soon.')
      setValues(initialValues)
      setErrors({})
      setSubmitted(false)
      if ((window as typeof window & { turnstile?: { reset: () => void } }).turnstile?.reset) {
        ;(window as typeof window & { turnstile?: { reset: () => void } }).turnstile?.reset()
      }
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again later.')
      setSubmitted(false)
    }
  }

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
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-text-muted" htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      value={values.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      className="h-12 rounded-lg border border-light-border bg-white px-4 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                    {errors.name ? <p className="text-xs text-red-500">{errors.name}</p> : null}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-text-muted" htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      className="h-12 rounded-lg border border-light-border bg-white px-4 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                    {errors.email ? <p className="text-xs text-red-500">{errors.email}</p> : null}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-muted" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    value={values.subject}
                    onChange={(event) => updateField('subject', event.target.value)}
                    className="h-12 rounded-lg border border-light-border bg-white px-4 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors"
                    placeholder="What would you like to discuss?"
                  />
                  {errors.subject ? <p className="text-xs text-red-500">{errors.subject}</p> : null}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-muted" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={6}
                    value={values.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    className="rounded-lg border border-light-border bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-text-primary/20 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : null}
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={values.company}
                    onChange={(event) => updateField('company', event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                {turnstileEnabled ? (
                  <div className="flex justify-start">
                    <div className="cf-turnstile" data-sitekey={import.meta.env.VITE_TURNSTILE_SITE_KEY} data-theme="light" />
                  </div>
                ) : null}
                {message ? (
                  <div className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${status === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
                    {status === 'success' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                    <p>{message}</p>
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading' || submitted}
                    className="inline-flex items-center gap-2 rounded-lg bg-text-primary px-8 py-3.5 text-sm font-medium text-background transition-all duration-200 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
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
