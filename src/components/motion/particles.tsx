import { } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

/** Slow drifting dots joined by faint lines. Draws only while on screen. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || reduced) return

    let frame = 0
    let width = 0
    let height = 0
    let dots: { x: number; y: number; vx: number; vy: number }[] = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(60, Math.round((width * height) / 16000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }))
    }

    const draw = () => {
      // Read the accent each frame so the theme button recolors the dots.
      const color = getComputedStyle(canvas).color
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = ctx.strokeStyle = color
      dots.forEach((a, i) => {
        a.x = (a.x + a.vx + width) % width
        a.y = (a.y + a.vy + height) % height
        ctx.globalAlpha = 0.45
        ctx.beginPath()
        ctx.arc(a.x, a.y, 2, 0, Math.PI * 2)
        ctx.fill()
        for (const b of dots.slice(i + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > 110) continue
          ctx.globalAlpha = 0.18 * (1 - distance / 110)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      })
      frame = requestAnimationFrame(draw)
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      visibility.disconnect()
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full text-primary max-md:hidden" />
}
