import { profile } from '@/data/content'
import type { Product } from '@/components/projects/types'

function Block({ title, text, points }: { title: string; text?: string; points?: string[] }) {
  if (!text && !points?.length) return null
  return (
    <section className="mt-9">
      <h2 className="text-3xl text-highlight">{title}</h2>
      {text && <p className="mt-3 leading-relaxed">{text}</p>}
      {points && (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-highlight">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** A case study as a plain page of its own, built to static HTML with no script. */
export function CaseStudy({ project, others }: { project: Product; others: Product[] }) {
  const home = '../../'
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <nav aria-label="Breadcrumb" className="text-sm">
        <a href={home} className="inline-block py-2 font-semibold text-highlight underline underline-offset-4">{profile.name}</a>
        <span aria-hidden> / </span>
        <a href={`${home}#projects`} className="inline-block py-2 underline underline-offset-4">Projects</a>
      </nav>
      <main>
        <p className="mt-6 text-sm text-highlight">{project.category}</p>
        <h1 className="mt-1 font-heading text-5xl leading-tight">{project.name}: case study</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {[project.role, project.platforms?.join(', '), `By ${profile.name}`].filter(Boolean).join(' · ')}
        </p>
        <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
        {project.image && (
          <figure className="mt-6">
            <img src={`${home}${project.image}`} alt={`${project.name} ${project.imageNote ? 'illustration' : 'preview'}`} width={800} height={450} className="aspect-video w-full rounded-2xl border object-cover object-top" />
            {project.imageNote && <figcaption className="mt-2 text-sm text-muted-foreground">{project.imageNote}, not a product screenshot.</figcaption>}
          </figure>
        )}
        {project.caseStudy?.map((section) => <Block key={section.title} {...section} />)}
        <Block title="Key features" points={project.features} />
        <Block title="My responsibilities" points={project.contributions} />
        <Block title="Tools" text={project.tools} />
        {project.screens && (
          <section className="mt-9">
            <h2 className="text-3xl text-highlight">App screens</h2>
            <ul className="mt-3 grid grid-cols-3 gap-3">
              {project.screens.map((screen) => (
                <li key={screen.src}>
                  <img src={`${home}${screen.src}`} alt={screen.alt} loading="lazy" className="w-full rounded-xl border" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <footer className="mt-12 border-t pt-6">
        <p className="text-lg">Hiring for project, product or business analysis work?</p>
        <p className="mt-3 flex flex-wrap gap-3">
          <a href={`${home}#contact`} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Contact {profile.name.split(' ')[0]}</a>
          <a href={`${home}${profile.cv}`} download className="rounded-full border border-primary/40 px-6 py-3 font-semibold">Download CV</a>
          {others.map((other) => (
            <a key={other.slug} href={`../${other.slug}/`} className="rounded-full border px-6 py-3 font-semibold">{other.name} case study</a>
          ))}
        </p>
      </footer>
    </div>
  )
}
