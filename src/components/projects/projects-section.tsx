import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { Tilt } from '@/components/motion/tilt'
import { ProjectCover } from '@/components/project-cover'
import { ProjectModal } from '@/components/projects/project-modal'
import type { Product } from '@/components/projects/types'
import { cn } from '@/lib/utils'

function Picture({ project, className }: { project: Product; className?: string }) {
  return project.image ? (
    <img src={project.image} alt="" loading="lazy" width={800} height={450} className={cn('w-full object-cover object-top', className)} />
  ) : (
    <ProjectCover kind={project.cover} />
  )
}

/** A clickable project card. The first one is wide, with the picture beside the text. */
function Card({ project, featured, onOpen }: { project: Product; featured?: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(
        'panel group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl text-left transition duration-300 hover:glow motion-safe:hover:-translate-y-1.5',
        featured && 'lg:grid lg:grid-cols-[1.35fr_1fr]',
      )}
    >
      <span className="relative block overflow-hidden">
        <Picture project={project} className={cn('aspect-video transition duration-700 motion-safe:group-hover:scale-110', featured && 'lg:aspect-auto lg:h-full lg:min-h-80')} />
        <span aria-hidden className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition duration-300 motion-safe:translate-y-2 motion-safe:opacity-0 motion-safe:group-hover:translate-y-0 motion-safe:group-hover:opacity-100 motion-safe:group-focus-visible:translate-y-0 motion-safe:group-focus-visible:opacity-100">
          <Maximize2 className="size-4" />
        </span>
        {project.imageNote && <span className="absolute bottom-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-xs text-white">{project.imageNote}</span>}
      </span>
      <span className={cn('flex flex-1 flex-col p-5', featured && 'lg:justify-center lg:p-8')}>
        <span className="text-xs text-highlight">{project.category.split(' · ').slice(0, 2).join(' · ')}</span>
        <span className={cn('mt-1 block font-heading text-2xl leading-tight', featured && 'lg:text-5xl')}>{project.name}</span>
        <span className="mt-3 text-sm leading-relaxed text-muted-foreground max-sm:line-clamp-3 sm:block">{project.summary}</span>
        <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-highlight lg:mt-6 lg:pt-0">
          View details <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </span>
    </button>
  )
}

export function ProjectsSection({ projects }: { projects: Product[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [first, ...rest] = projects

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="sm:col-span-2 lg:col-span-3">
          <Card project={first} featured onOpen={() => setOpen(0)} />
        </Reveal>
        {rest.map((project, i) => (
          // With five cards after the wide one, the last row has two: let the final card fill the gap.
          <Reveal key={project.name} delay={(i % 3) * 0.12} className={cn('h-full', i === rest.length - 1 && rest.length % 3 === 2 && 'lg:col-span-2')}>
            <Tilt className="h-full">
              <Card project={project} onOpen={() => setOpen(i + 1)} />
            </Tilt>
          </Reveal>
        ))}
      </div>
      <ProjectModal projects={projects} index={open} onChange={setOpen} />
    </>
  )
}
