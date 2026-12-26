import { Sheet } from 'lucide-react'
import type { CSSProperties } from 'react'
import { siAsana, siClickup, siConfluence, siFigma, siJira, siNotion, siPostman, siTrello } from 'simple-icons'
import { Reveal } from '@/components/motion/reveal'
import { Tilt } from '@/components/motion/tilt'

// Logos for the tools listed in data/content.ts. A tool without one gets a sheet icon.
const logos: Record<string, { path: string; hex: string }> = {
  Jira: siJira,
  Confluence: siConfluence,
  Notion: siNotion,
  ClickUp: siClickup,
  Asana: siAsana,
  Trello: siTrello,
  Figma: siFigma,
  Postman: siPostman,
}

/** The tools as floating tiles above a glowing platform. */
export function Toolkit({ tools }: { tools: string[] }) {
  return (
    <div className="relative">
      <ul className="relative z-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
        {tools.map((tool, i) => (
          <li key={tool} className="tool-tile" style={{ '--delay': `${(i % 4) * -1.1}s` } as CSSProperties}>
            <Reveal delay={(i % 5) * 0.08}>
              <Tilt>
                <div className="panel flex flex-col items-center gap-3 rounded-3xl px-1 py-5 transition-shadow hover:glow">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white shadow-lg sm:size-14">
                    {logos[tool] ? (
                      <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill={`#${logos[tool].hex}`}>
                        <path d={logos[tool].path} />
                      </svg>
                    ) : (
                      <Sheet aria-hidden className="size-7 text-[#107c41]" />
                    )}
                  </span>
                  <span className="text-center text-xs font-semibold">{tool}</span>
                </div>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mx-auto mt-6 h-10 w-4/5 rounded-[50%] border border-primary/50 bg-primary/10 shadow-[0_0_60px_8px_color-mix(in_oklch,var(--glow)_35%,transparent)]" />
    </div>
  )
}
