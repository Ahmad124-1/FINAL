'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FadeUp } from '@/components/shared/FadeUp'
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { navigation } from '@/data'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const year = new Date().getFullYear()

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <footer className="bg-white border-t border-light-border py-12 md:py-16">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <FadeUp>
            <span className="text-sm font-medium tracking-widest uppercase text-text-muted">
              Designed & Developed by Muhammad Ahmad Zeeshan
            </span>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="flex items-center gap-6">
              {navigation.slice(0, 4).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex items-center gap-4">
              <a href="#" className="text-text-muted transition-colors duration-200 hover:text-text-primary" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="text-text-muted transition-colors duration-200 hover:text-text-primary" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="mailto:ahmad.zeeshan@email.com" className="text-text-muted transition-colors duration-200 hover:text-text-primary" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.3}>
          <div className="mt-8 pt-8 border-t border-light-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-muted">
              &copy; {year} Muhammad Ahmad Zeeshan. All rights reserved.
            </p>
            <p className="text-xs text-text-muted">
              Built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </FadeUp>
      </Container>

      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center rounded-full border border-light-border bg-white p-3 text-text-muted transition-all duration-200 hover:border-text-primary/10 hover:text-text-primary hover:-translate-y-1"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </footer>
  )
}
