import NumberFlow from '@number-flow/react'
import { useInView } from 'motion/react'
import { useRef, useSyncExternalStore } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

/** Counts up to the number at the start of `value` (e.g. "80%") once it is visible. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [, number, suffix] = value.match(/^(\d+)(.*)$/) ?? []

  // The built page carries the real number; counting starts once scripts run.
  const running = useSyncExternalStore(() => () => {}, () => true, () => false)

  if (!number || reduced || !running) return <span ref={ref}>{value}</span>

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
