'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigation } from '@/data'
import { FadeUp } from '@/components/shared/FadeUp'
import { Container } from '@/components/layout/Container'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-light-border'
            : 'bg-transparent'
        }`}
      >
        <Container size="wide" className="flex items-center justify-between h-full">
          <FadeUp delay={0}>
            <span className="text-sm font-medium tracking-widest uppercase text-text-primary">
              Muhammad Ahmad Zeeshan
            </span>
          </FadeUp>

          <div className="hidden md:flex items-center gap-12">
            {navigation.map((link, i) => (
              <FadeUp key={link.label} delay={0.05 * i}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium tracking-wide text-text-secondary transition-colors duration-200 hover:text-text-primary group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-px w-0 bg-text-primary transition-all duration-200 group-hover:w-full" />
                </a>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.3}>
            <div className="hidden md:block">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-light-border bg-white px-5 py-2.5 text-sm font-medium text-text-primary shadow-sm transition-all duration-200 hover:border-text-primary/20 hover:shadow-md"
              >
                Let&apos;s Connect
              </a>
            </div>
          </FadeUp>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-text-primary"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </Container>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl md:hidden"
          >
            <Container className="flex flex-col h-full">
              <div className="flex items-center justify-between h-16">
                <span className="text-sm font-medium tracking-widest uppercase text-text-primary">
                  Muhammad Ahmad Zeeshan
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-text-primary"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 flex flex-col items-center justify-center gap-8">
                {navigation.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    className="text-2xl font-display font-semibold tracking-tight text-text-primary hover:text-text-secondary transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="pb-8">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full rounded-lg border border-light-border bg-white px-6 py-3.5 text-sm font-medium text-text-primary shadow-sm transition-all duration-200 hover:border-text-primary/20"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
