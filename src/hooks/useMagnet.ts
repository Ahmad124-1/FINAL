import { useState, useRef, useCallback } from 'react'

export function useMagnet(padding = 150, strength = 3) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return
      const { left, top, width, height } = ref.current.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2
      const distX = e.clientX - centerX
      const distY = e.clientY - centerY

      const withinPadding =
        Math.abs(e.clientX - left) < padding + width / 2 &&
        Math.abs(e.clientY - top) < padding + height / 2

      if (withinPadding) {
        setPosition({
          x: distX / strength,
          y: distY / strength,
        })
      } else {
        setPosition({ x: 0, y: 0 })
      }
    },
    [padding, strength],
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  return { ref, position, handlers: { onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave } }
}
