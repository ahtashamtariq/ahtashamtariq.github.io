import NumberFlow from '@number-flow/react'
import { useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'

/** Counts up to the number at the start of `value` (e.g. "80%") once it is visible. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [, number, suffix] = value.match(/^(\d+)(.*)$/) ?? []

  if (!number || reduced) return <span>{value}</span>

  return (
    <span ref={ref}>
      <NumberFlow
        value={inView ? Number(number) : 0}
        suffix={suffix}
        transformTiming={{ duration: 1400, easing: 'ease-out' }}
      />
    </span>
  )
}
