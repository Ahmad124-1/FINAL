import { cn } from '@/lib/utils'

interface GlowBackgroundProps {
  children: React.ReactNode
  className?: string
  color?: string
}

export function GlowBackground({ children, className, color = 'rgba(59,130,246,0.08)' }: GlowBackgroundProps) {
  return (
    <div className={cn('relative', className)}>
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse at center, ${color} 0%, transparent 70%)`,
        }}
      />
      {children}
    </div>
  )
}
