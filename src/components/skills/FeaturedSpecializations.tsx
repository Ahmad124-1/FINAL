'use client'

import { motion } from 'framer-motion'
import { FadeUp } from '@/components/shared/FadeUp'
import { specializations } from '@/data'
import { Brain, Globe, Zap, Search } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Globe,
  Zap,
  Search,
}

export function FeaturedSpecializations() {
  return (
    <FadeUp className="mt-20 md:mt-28">
      <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-6 md:mb-8">
        Featured Specializations
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {specializations.map((spec, i) => {
          const Icon = iconMap[spec.icon]
          if (!Icon) return null

          return (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="group rounded-2xl border border-light-border bg-white p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-light-border bg-secondary/50 text-text-secondary transition-colors duration-300 group-hover:border-text-primary/20 group-hover:text-text-primary group-hover:rotate-2">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-text-primary mb-2">{spec.title}</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">{spec.description}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </FadeUp>
  )
}
