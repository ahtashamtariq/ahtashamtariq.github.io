import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react'
import { motion, useInView, type PanInfo } from 'motion/react'
import { useRef, useState } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { Section } from '@/components/sections/section'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/lib/use-reduced-motion'

export type Testimonial = { name: string; title: string; linkedin: string; quote: string }

type Module = { testimonials: Testimonial[] }
// testimonials.ts is published. testimonials.local.ts shows only on this computer's dev server.
const approved = import.meta.glob<Module>('../../data/testimonials.ts', { eager: true })
const preview = import.meta.env.DEV ? import.meta.glob<Module>('../../data/testimonials.local.ts', { eager: true }) : {}
const published = Object.values(approved)[0]
const testimonials = (published ?? Object.values(preview)[0])?.testimonials ?? []

const initials = (name: string) => name.split(' ').map((part) => part[0]).join('')
// Longer quotes stay on screen longer.
const seconds = (quote: string) => Math.max(5, Math.round(quote.split(/\s+/).length * 0.25))

export function Recommendations() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [held, setHeld] = useState(false) // Mouse or keyboard focus is on the slider.

  if (testimonials.length === 0) return null

  const count = testimonials.length
  const goTo = (index: number) => setActive((index + count) % count)
  const running = inView && !stopped && !held
  // The same fade and rise for every slide: paragraphs first, then the name.
  const enter = (shown: boolean, order: number) => ({
    initial: false,
    animate: shown || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.35, delay: shown && !reduced ? order * 0.07 : 0, ease: [0.22, 1, 0.36, 1] as const },
  })
  const swipe = (_: unknown, { offset, velocity }: PanInfo) => {
    const push = offset.x + velocity.x * 0.2
    if (Math.abs(push) > 80) goTo(active + (push < 0 ? 1 : -1))
  }

  return (
    <Section id="recommendations" title="What Colleagues" highlight="Say">
      <Reveal>
        <p className="-mt-6 mb-8 max-w-2xl text-lg text-muted-foreground">
          Professional recommendations from colleagues I've worked with in FinTech, Business Analysis and software delivery.
        </p>
        {!published && (
          <p className="mb-4 w-fit rounded-full border border-dashed px-3 py-1 text-sm">Preview only: waiting for permission to publish</p>
        )}
      </Reveal>
      <Reveal delay={0.1}>
        <div
          ref={ref}
          role="group"
          aria-roledescription="carousel"
          aria-label="Recommendations"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
          className="grid gap-4 lg:grid-cols-[18rem_1fr]"
        >
          {/* The people: a row of badges on phones, a list beside the quote on wide screens. */}
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:grid-rows-3 lg:gap-3">
            {testimonials.map((person, i) => (
              <button
                key={person.name}
                type="button"
                aria-label={`Show recommendation from ${person.name}`}
                aria-current={i === active}
                onClick={() => goTo(i)}
                className={cn(
                  'relative flex min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border bg-card px-2 py-3 text-center transition duration-200 sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:text-left',
                  i === active ? 'border-primary bg-primary/10 shadow-lg lg:translate-x-1' : 'hover:border-primary/50 motion-safe:hover:-translate-y-0.5',
                )}
              >
                <span aria-hidden className={cn('grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-200', i === active ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                  {initials(person.name)}
                </span>
                <span className="min-w-0 sm:flex-1">
                  <span className="block text-sm leading-tight font-bold sm:text-base">{person.name}</span>
                  <span className="mt-0.5 hidden text-xs leading-snug text-muted-foreground sm:block">{person.title}</span>
                </span>
                <ChevronRight aria-hidden className={cn('hidden size-4 shrink-0 text-highlight transition-opacity lg:block', i !== active && 'opacity-0')} />
                {/* Time left on this slide; when the bar fills, the next one shows. */}
                {i === active && !reduced && (
                  <span
                    key={active}
                    aria-hidden
                    onAnimationEnd={() => goTo(active + 1)}
                    className="slide-timer absolute inset-x-4 bottom-0 h-1 origin-left rounded-full bg-primary"
                    style={{ animationDuration: `${seconds(person.quote)}s`, animationPlayState: running ? 'running' : 'paused' }}
                  />
                )}
              </button>
            ))}
          </div>

          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={swipe}
            className="dark relative flex cursor-grab flex-col overflow-hidden rounded-[2rem] border border-primary/20 bg-popover text-foreground shadow-2xl active:cursor-grabbing"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(30rem_18rem_at_100%_0%,color-mix(in_oklch,var(--glow)_34%,transparent),transparent_70%),radial-gradient(24rem_18rem_at_0%_100%,color-mix(in_oklch,var(--glow)_18%,transparent),transparent_70%)]" />
            <div aria-hidden className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
            <Quote aria-hidden className="pointer-events-none absolute right-6 bottom-20 hidden size-44 text-primary/10 lg:block" />

            {/* All slides share one grid cell, so the card never changes height. */}
            <div className="relative grid flex-1">
              {testimonials.map((person, i) => (
                <figure
                  key={person.name}
                  inert={i !== active}
                  aria-label={`${i + 1} of ${count}`}
                  className={cn('flex flex-col gap-5 px-6 py-6 [grid-area:1/1] sm:px-10 sm:pt-8', i === active ? 'opacity-100 transition-opacity duration-200' : 'h-0 overflow-hidden py-0! opacity-0 lg:h-auto lg:pt-8! lg:pb-6!')}
                >
                  <motion.figcaption {...enter(i === active, 0)} className="flex items-center gap-4 border-b pb-5">
                    <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground ring-4 ring-primary/25">
                      {initials(person.name)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-tight font-bold sm:text-xl">{person.name}</span>
                      <span className="mt-1 block text-sm leading-snug text-highlight">{person.title}</span>
                    </span>
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`LinkedIn profile of ${person.name}`}
                      className="inline-flex shrink-0 items-center gap-1 min-h-10 min-w-10 justify-center rounded-full border p-2.5 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground sm:px-4 sm:py-2"
                    >
                      <span className="hidden sm:inline">LinkedIn</span> <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </motion.figcaption>
                  <blockquote className="space-y-3 leading-relaxed sm:text-[1.05rem]">
                    {person.quote.split('\n\n').map((paragraph, p, all) => (
                      <motion.p key={p} {...enter(i === active, p + 1)}>
                        {p === 0 && '“'}
                        {paragraph}
                        {p === all.length - 1 && '”'}
                      </motion.p>
                    ))}
                  </blockquote>
                </figure>
              ))}
            </div>

            <div className="relative mx-6 flex items-center justify-between gap-3 border-t py-4 sm:mx-10">
              <p aria-hidden className="font-heading text-sm font-bold text-muted-foreground">
                <span className="text-2xl text-foreground">{String(active + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="size-10 rounded-full" aria-label="Previous recommendation" onClick={() => goTo(active - 1)}>
                  <ChevronLeft aria-hidden />
                </Button>
                {!reduced && (
                  <Button variant="outline" size="icon" className="size-10 rounded-full" aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setStopped(!stopped)}>
                    {stopped ? <Play aria-hidden /> : <Pause aria-hidden />}
                  </Button>
                )}
                <Button size="icon" className="size-10 rounded-full" aria-label="Next recommendation" onClick={() => goTo(active + 1)}>
                  <ChevronRight aria-hidden />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Reveal>
    </Section>
  )
}
