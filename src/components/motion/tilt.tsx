import { motion, useMotionValue, useSpring } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

const MAX_DEGREES = 6

/** Tilts its content toward the mouse in 3D. Touch screens are left alone. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 180, damping: 20 })
  const rotateY = useSpring(y, { stiffness: 180, damping: 20 })

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientY - box.top) / box.height - 0.5) * -MAX_DEGREES)
    y.set(((event.clientX - box.left) / box.width - 0.5) * MAX_DEGREES)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  )
}
