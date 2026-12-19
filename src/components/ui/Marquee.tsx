import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface MarqueeProps {
  children: React.ReactNode
  speed?: number
  className?: string
  reverse?: boolean
  /** Static Tailwind `from-*` class for the edge fade (must be a literal for CSS extraction) */
  fadeFrom?: string
}

/** Infinite horizontal marquee. Duplicates content for a seamless loop. */
export function Marquee({
  children,
  speed = 28,
  className,
  reverse,
  fadeFrom = 'from-white/85',
}: MarqueeProps) {
  const reduce = useReducedMotion()
  const [width, setWidth] = useState(0)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setWidth(el.scrollWidth / 2))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (reduce) {
    return (
      <div className={`overflow-hidden ${className ?? ''}`}>
        <div ref={innerRef} className="flex w-max gap-10">
          {children}
        </div>
      </div>
    )
  }

  const duration = Math.max(width / speed, 12)

  return (
    <div className={`group relative overflow-hidden ${className ?? ''}`}>
      <motion.div
        className="flex w-max"
        animate={{ x: reverse ? [0, -width] : [-width, 0] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        <div ref={innerRef} className="flex shrink-0 items-center gap-10 pr-10">
          {children}
        </div>
        <div aria-hidden className="flex shrink-0 items-center gap-10 pr-10">
          {children}
        </div>
      </motion.div>
      {/* edge fades */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r to-transparent ${fadeFrom}`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l to-transparent ${fadeFrom}`}
      />
    </div>
  )
}
