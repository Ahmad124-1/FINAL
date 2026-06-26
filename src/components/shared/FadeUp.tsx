import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FadeUpProps {
  delay?: number
  duration?: number
  y?: number
  children: React.ReactNode
  className?: string
  once?: boolean
}

export function FadeUp({ delay = 0, duration = 0.7, y = 24, children, className, once = true }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.1 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export function StaggerContainer({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { delay, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
