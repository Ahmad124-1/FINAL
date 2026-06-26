'use client'

import { motion } from 'framer-motion'
import { techStack } from '@/data'

const transition = { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="relative z-10 flex h-screen items-center">
        <div className="section-container w-full max-w-3xl">
          <div className="flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0 }}
              className="text-sm font-medium text-text-secondary"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.12 }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tight text-text-primary"
            >
              Muhammad Ahmad Zeeshan
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.24 }}
              className="font-display text-3xl md:text-5xl font-bold tracking-tight text-text-secondary"
            >
              Software that solves real problems.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.36 }}
              className="max-w-[620px] text-base md:text-lg text-text-secondary leading-relaxed"
            >
              I build scalable web applications, AI-powered software, and backend systems with a focus on
              performance, reliability, and thoughtful user experiences. From frontend interfaces to production APIs,
              I solve complex problems through clean engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.48 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-text-primary px-8 py-3.5 text-sm font-medium text-background transition-all duration-200 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-light-border px-8 py-3.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-text-primary/20 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.6 }}
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-text-secondary shadow-sm transition-colors duration-200 hover:border-text-primary/20 hover:text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-text-muted">Scroll</span>
        <div className="h-8 w-px relative overflow-hidden rounded-full bg-light-border">
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-text-primary/80"
          />
        </div>
      </motion.div>
    </section>
  )
}
