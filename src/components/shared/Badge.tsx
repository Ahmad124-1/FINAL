import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  pulse?: boolean
}

const Badge = forwardRef<HTMLDivElement, BadgeProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, pulse = false, ...props }, ref) => {
    return (
      <span ref={ref} className={cn('inline-flex items-center gap-2 rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-text-secondary shadow-sm', className)} {...props}>
        {pulse && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
        )}
        {children}
      </span>
    )
  },
)

Badge.displayName = 'Badge'

export { Badge }
