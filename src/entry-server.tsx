// Used only at build time, by scripts/prerender.mjs, to write the pages as HTML.
import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.tsx'
import { profile, projects } from '@/data/content'
import { CaseStudy } from '@/pages/case-study'

export const renderHome = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

export const caseStudies = projects
  .filter((project) => project.slug)
  .map((project) => ({
    slug: project.slug!,
    name: project.name,
    author: profile.name,
    description: project.summary,
    image: project.image!,
    html: renderToStaticMarkup(<CaseStudy project={project} others={projects.filter((p) => p.slug && p !== project)} />),
  }))
