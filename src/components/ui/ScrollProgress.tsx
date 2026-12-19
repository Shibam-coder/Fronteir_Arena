import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin scroll-progress bar pinned to the top of the viewport. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  return (
    <motion.div
      className={`fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-neutral-900 ${className ?? ''}`}
      style={{ scaleX }}
      aria-hidden
    />
  )
}
