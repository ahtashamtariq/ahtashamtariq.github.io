import { ChevronDown, ClipboardList, KanbanSquare, Lightbulb, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { Toolkit } from '@/components/sections/toolkit'
import { services, skills } from '@/data/content'
import { cn } from '@/lib/utils'

// Each skill group takes its icon and one-line summary from the matching service,
// so every area appears once on the page.
const areas: Record<string, { icon: typeof ClipboardList; service: string }> = {
  'Business analysis': { icon: ClipboardList, service: 'Business Analysis' },
  'Project management': { icon: KanbanSquare, service: 'Technical Project Management' },
  'Product management': { icon: Lightbulb, service: 'Product Strategy & Planning' },
  'Technical and quality': { icon: ShieldCheck, service: 'UAT & Release Coordination' },
}
const summaries = new Map(services.map(([name, text]) => [name, text] as const))

export function SkillsSection() {
  // On phones each card starts short; its full list opens on request.
  const [open, setOpen] = useState<string[]>([])
  const tools = skills.find(([name]) => name === 'Tools')![1]

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2">
        {skills.filter(([name]) => name !== 'Tools').map(([name, items], i) => {
          const { icon: Icon, service } = areas[name]
          return (
            <li key={name}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <article className="panel h-full rounded-3xl p-6 transition duration-300 hover:glow motion-safe:hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="text-3xl">{name}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{summaries.get(service)}</p>
                  <button
                    type="button"
                    className="mt-3 flex min-h-10 cursor-pointer items-center gap-1 text-sm font-semibold text-highlight md:hidden"
                    aria-expanded={open.includes(name)}
                    onClick={() => setOpen(open.includes(name) ? open.filter((n) => n !== name) : [...open, name])}
                  >
                    {open.includes(name) ? 'Hide skills' : `Show ${items.length} skills`}
                    <ChevronDown aria-hidden className={cn('size-4', open.includes(name) && 'rotate-180')} />
                  </button>
                  <ul className={cn('mt-2 flex-wrap gap-1.5 border-t pt-4 md:mt-4 md:flex', open.includes(name) ? 'flex' : 'hidden')}>
                    {items.map((item) => (
                      <li key={item} className="rounded-full bg-secondary px-3 py-1 text-sm">{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
      <Reveal>
        <h3 className="mt-14 mb-6 text-center text-3xl">
          Tools I <em className="text-highlight">work with</em>
        </h3>
      </Reveal>
      <Toolkit tools={tools} />
    </>
  )
}
