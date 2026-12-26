import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const TYPE_MS = 65
const DELETE_MS = 35
const HOLD_MS = 2500
const GAP_MS = 300

/**
 * Types and deletes each title in turn. With reduced motion, whole titles
 * swap with no typing or blinking cursor.
 */
export function TypedTitles({ titles }: { titles: string[] }) {
  const reduced = useReducedMotion()
  const [{ index, length, deleting }, setState] = useState({ index: 0, length: 0, deleting: false })
  const title = titles[index]

  useEffect(() => {
    const next = (index + 1) % titles.length
    let delay: number
    let state = { index, length, deleting }

    if (reduced) {
      delay = HOLD_MS
      state = { index: next, length: 0, deleting: false }
    } else if (!deleting && length < title.length) {
      delay = TYPE_MS
      state.length = length + 1
    } else if (!deleting) {
      delay = HOLD_MS
      state.deleting = true
    } else if (length > 0) {
      delay = DELETE_MS
      state.length = length - 1
    } else {
      delay = GAP_MS
      state = { index: next, length: 0, deleting: false }
    }

    const timer = setTimeout(() => setState(state), delay)
    return () => clearTimeout(timer)
  }, [index, length, deleting, reduced, title, titles.length])

  return (
    <p className="font-heading text-[clamp(1.25rem,6.5vw,2.5rem)] leading-tight font-bold whitespace-nowrap text-highlight">
      {/* Screen readers get the whole list once, not each keystroke. */}
      <span className="sr-only">{titles.join(', ')}</span>
      <span aria-hidden data-typed>
        {reduced ? title : title.slice(0, length)}
      </span>
      {!reduced && <span aria-hidden className="ml-1 inline-block h-[0.9em] w-0.5 animate-pulse bg-current align-[-0.1em]" />}
      {/* Zero-width space keeps the line height while the title is empty. */}
      {'\u200B'}
    </p>
  )
}
