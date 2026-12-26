import { motion, useScroll, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'

/** A timeline rail that fills as you scroll past its content. */
export function ScrollLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div ref={ref} className="relative pl-7">
      <div aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-border" />
      <motion.div aria-hidden className="absolute inset-y-0 left-0 w-0.5 origin-top bg-primary" style={{ scaleY }} />
      {children}
    </div>
  )
}
