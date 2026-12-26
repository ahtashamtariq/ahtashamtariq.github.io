import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { motion, useScroll, useSpring } from 'motion/react'
import { useEffect } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

/** Smooth scrolling plus a thin reading-progress bar. */
export function ScrollEffects() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    if (reduced) return // Keep the browser's own scrolling.
    const lenis = new Lenis({ autoRaf: true, anchors: true })
    return () => lenis.destroy()
  }, [reduced])

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-primary"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
    />
  )
}
