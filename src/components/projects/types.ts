import type { Cover } from '@/components/project-cover'

export type CaseSection = { title: string; text?: string; points?: string[] }

export type Product = {
  name: string
  slug?: string // Set to give the case study its own page at /projects/<slug>/.
  category: string
  role?: string
  cover: Cover // Drawn art, used when there is no screenshot.
  image?: string // Screenshot shown at the top of the card.
  imageNote?: string // Shown over the picture, e.g. when it is not a real screenshot.
  screens?: { src: string; alt: string }[]
  summary: string // One short sentence, always visible.
  description: string
  result?: { value: string; text: string }
  platforms?: string[]
  features?: string[]
  contributions?: string[] // Add only responsibilities you really had.
  tools?: string // Add only tools you really used on this project.
  links?: { label: string; href: string }[]
  caseStudy?: CaseSection[]
}
