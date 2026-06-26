import { motion } from 'framer-motion'
import { forwardRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-text-primary text-background hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5',
      secondary: 'border border-light-border bg-white text-text-primary hover:border-text-primary/20 hover:-translate-y-0.5',
      ghost: 'text-text-secondary hover:text-text-primary hover:-translate-y-0.5',
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.25 }}
        className={cn('inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200', variants[variant], className)}
        {...(props as any)}
      >
        {children}
        {variant !== 'ghost' && <ArrowRight className="h-4 w-4" />}
      </motion.button>
    )
  },
)
Button.displayName = 'Button'

export { Button }
