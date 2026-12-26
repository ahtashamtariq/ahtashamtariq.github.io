import type { ReactNode } from 'react'
import { Aurora } from '@/components/motion/aurora'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

export function Section({
  id,
  title,
  highlight,
  dark,
  children,
}: {
  id: string
  title: string
  highlight: string
  dark?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={cn('relative overflow-hidden bg-background px-5 py-20 text-foreground', dark && 'dark')}>
      {dark && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(30rem_20rem_at_80%_15%,color-mix(in_oklch,var(--glow)_33%,transparent),transparent_70%),radial-gradient(28rem_22rem_at_5%_90%,color-mix(in_oklch,var(--glow)_22%,transparent),transparent_70%)]"
        />
      )}
      {dark && <Aurora />}
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <h2 className="mb-10 text-4xl sm:text-5xl">
            {title} <span className="text-highlight">{highlight}</span>
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
