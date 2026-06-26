import { motion } from 'framer-motion'
import { forwardRef, useRef, useEffect, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

const MagneticButton = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & MagneticButtonProps>(
  ({ children, className, strength = 0.3 }, ref) => {
    const innerRef = useRef<HTMLDivElement>(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })

    const handleMouseMove = useCallback((e: MouseEvent) => {
      const el = innerRef.current
      if (!el) return
      const { left, top, width, height } = el.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2
      const distX = e.clientX - centerX
      const distY = e.clientY - centerY
      setPosition({
        x: distX * strength,
        y: distY * strength,
      })
    }, [strength])

    const handleMouseLeave = useCallback(() => {
      setPosition({ x: 0, y: 0 })
    }, [])

    useEffect(() => {
      const el = innerRef.current
      if (!el) return
      el.addEventListener('mousemove', handleMouseMove as EventListener)
      el.addEventListener('mouseleave', handleMouseLeave as EventListener)
      return () => {
        el.removeEventListener('mousemove', handleMouseMove as EventListener)
        el.removeEventListener('mouseleave', handleMouseLeave as EventListener)
      }
    }, [handleMouseMove, handleMouseLeave])

    return (
      <motion.div
        ref={ref}
        className={cn('inline-block', className)}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      >
        <div ref={innerRef} className="inline-block">
          {children}
        </div>
      </motion.div>
    )
  },
)

MagneticButton.displayName = 'MagneticButton'

export { MagneticButton }
