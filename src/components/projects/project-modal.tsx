import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { ProjectCover } from '@/components/project-cover'
import type { Product } from '@/components/projects/types'
import { Button } from '@/components/ui/button'

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <section>
      <h4 className="text-lg font-bold text-highlight">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-highlight">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

/** The full view of one project, in a pop-up. The native dialog handles focus and Escape. */
export function ProjectModal({ projects, index, onChange }: { projects: Product[]; index: number | null; onChange: (index: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const heading = useId()
  const project = index === null ? null : projects[index]

  useEffect(() => {
    const dialog = ref.current!
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
    body.current?.scrollTo(0, 0) // A new project starts at the top.
  }, [project])

  const step = (by: number) => onChange((index! + by + projects.length) % projects.length)
  const round = 'size-10 shrink-0 rounded-full'

  return (
    <dialog
      ref={ref}
      aria-labelledby={heading}
      data-lenis-prevent
      onClose={() => onChange(null)}
      // A click on the dimmed backdrop lands on the dialog itself.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      className="modal dark m-auto max-h-[92dvh] w-[min(56rem,calc(100%-1.5rem))] overflow-hidden rounded-3xl border border-primary/30 bg-popover p-0 text-left text-foreground shadow-2xl backdrop:bg-[#0c0a09]/80 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="flex max-h-[92dvh] flex-col">
          <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="relative">
              {project.image ? (
                <img src={project.image} alt={`${project.name} preview`} width={800} height={450} className="aspect-video max-h-[46dvh] w-full object-cover object-top" />
              ) : (
                <ProjectCover kind={project.cover} />
              )}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-popover to-transparent" />
              {project.imageNote && <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-0.5 text-xs text-white">{project.imageNote}</span>}
            </div>
            <Button size="icon" className="absolute top-3 right-3 size-10 rounded-full" aria-label="Close project" onClick={() => ref.current?.close()}>
              <X aria-hidden />
            </Button>

            <div className="space-y-7 px-5 pt-2 pb-8 sm:px-9">
              <header>
                <p className="text-sm text-highlight">{project.category}</p>
                <h3 id={heading} className="mt-1 text-4xl sm:text-5xl">{project.name}</h3>
                <ul aria-label="Role and platforms" className="mt-4 flex flex-wrap gap-2 text-sm">
                  {project.role && <li className="rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground">{project.role}</li>}
                  {project.platforms?.map((p) => (
                    <li key={p} className="rounded-full border px-3 py-1">{p}</li>
                  ))}
                </ul>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.description}</p>
              </header>

              {(project.features || project.contributions) && (
                <div className="grid gap-7 md:grid-cols-2">
                  <List title="Key features" items={project.features} />
                  <List title="My contribution" items={project.contributions} />
                </div>
              )}

              {project.screens && (
                <section>
                  <h4 className="text-lg font-bold text-highlight">App screens</h4>
                  <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-4">
                    {project.screens.map((screen) => (
                      <li key={screen.src}>
                        <a href={screen.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border">
                          <img src={screen.src} alt={screen.alt} loading="lazy" className="w-full transition duration-300 motion-safe:hover:scale-105" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.caseStudy?.map((section) => (
                <section key={section.title}>
                  <h4 className="text-lg font-bold text-highlight">{section.title}</h4>
                  {section.text && <p className="mt-2 leading-relaxed">{section.text}</p>}
                  {section.points && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed marker:text-highlight">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {project.tools && (
                <section>
                  <h4 className="text-lg font-bold text-highlight">Tools</h4>
                  <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                    {project.tools.split(', ').map((tool) => (
                      <li key={tool} className="rounded-full bg-secondary px-3 py-1">{tool}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t px-4 py-3 sm:px-9">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className={round} aria-label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden />
              </Button>
              <span className="text-sm tabular-nums text-muted-foreground">{index! + 1} / {projects.length}</span>
              <Button variant="outline" size="icon" className={round} aria-label="Next project" onClick={() => step(1)}>
                <ChevronRight aria-hidden />
              </Button>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {project.links?.map((link, i) => (
                <Button key={link.href} asChild variant={i === 0 ? 'default' : 'outline'} size="lg" className="h-10 rounded-full px-4">
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ArrowUpRight aria-hidden />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
