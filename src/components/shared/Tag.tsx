import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TagProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
}

export function Tag({ children, className, hoverable = true }: TagProps) {
  return (
    <motion.span
      whileHover={hoverable ? { y: -1, scale: 1.02 } : undefined}
      transition={{ duration: 0.2 }}
      className={cn(
        'inline-flex items-center rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-text-secondary shadow-sm transition-colors duration-200',
        hoverable && 'hover:border-text-primary/10 hover:text-text-primary',
        className,
      )}
    >
      {children}
    </motion.span>
  )
}
