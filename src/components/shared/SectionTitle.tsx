import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionTitleProps {
  label: string
  title: string
  description?: string
  className?: string
}

export function SectionTitle({ label, title, description, className }: SectionTitleProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
