import { ArrowUpRight, Download } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Aurora } from '@/components/motion/aurora'
import { CountUp } from '@/components/motion/count-up'
import { Particles } from '@/components/motion/particles'
import { TypedTitles } from '@/components/motion/typed-titles'
import { profile } from '@/data/content'

const titles = [
  'Senior Business Analyst',
  'Technical Project Manager',
  'Product Manager',
  'Software Project Manager',
  'Product Owner',
]
const initials = profile.name.split(' ').map((w) => w[0]).join('')
const ease = [0.22, 1, 0.36, 1] as const
// Each part of the hero rises into place, one after another. Nothing starts fully
// hidden, so the page reads as loaded straight away.
const enter = (delay: number) => ({
  initial: { opacity: 0.01, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: delay / 2, ease },
})

export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  // The photo drifts a little as you scroll, which gives it depth.
  const drift = useTransform(scrollY, [0, 600], [0, reduced ? 0 : 60])

  return (
    <section id="home" className="relative overflow-hidden px-5 pt-28 pb-16 lg:flex lg:min-h-dvh lg:items-center">
      <Aurora />
      <Particles />
      <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="min-w-0 text-center lg:text-left">
          <motion.p {...enter(0.05)} className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-highlight">
            {profile.location}
          </motion.p>
          <motion.h1 {...enter(0.15)} className="mt-5 text-6xl leading-[0.98] sm:text-7xl lg:text-8xl">
            <span className="block text-3xl text-muted-foreground sm:text-4xl">Hello, I’m </span>
            {profile.name.split(' ')[0]} <span className="text-highlight">{profile.name.split(' ').slice(1).join(' ')}.</span>
          </motion.h1>
          <motion.div {...enter(0.28)} className="mt-4">
            <TypedTitles titles={titles} />
          </motion.div>
          <motion.p {...enter(0.4)} className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
            I connect business strategy with technology to deliver impactful digital products across FinTech, SaaS, AI, and Healthcare.
          </motion.p>
          <motion.div {...enter(0.52)} className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#projects" className="flex items-center gap-1 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:glow motion-safe:hover:-translate-y-0.5">
              Portfolio <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a href="#contact" className="rounded-full border border-primary/40 px-7 py-3.5 font-semibold transition hover:bg-primary/15 motion-safe:hover:-translate-y-0.5">
              Hire me
            </a>
            <a href={profile.cv} download className="flex items-center gap-2 rounded-full border border-primary/40 px-7 py-3.5 font-semibold transition hover:bg-primary/15 motion-safe:hover:-translate-y-0.5">
              <Download aria-hidden className="size-4" /> Download CV
            </a>
          </motion.div>
        </div>

        <motion.div {...enter(0.3)} className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -inset-5 rounded-full border border-dashed border-primary/35" />
          <div className="panel relative flex aspect-4/5 items-end justify-center overflow-hidden rounded-t-full rounded-b-3xl">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side_at_50%_90%,color-mix(in_oklch,var(--glow)_40%,transparent),transparent)]" />
            {profile.photo ? (
              <motion.img style={{ y: drift }} src={profile.photo} alt={profile.name} width={800} height={713} fetchPriority="high" className="relative h-[88%] w-full object-contain object-bottom" />
            ) : (
              <span aria-hidden className="relative mb-28 font-heading text-8xl text-highlight">{initials}</span>
            )}
          </div>
          {/* Sits on the frame's bottom edge, with a solid background so it stays readable over the photo. */}
          <p className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 items-center gap-3 rounded-full border border-primary/40 bg-popover py-2.5 pr-6 pl-5 whitespace-nowrap text-popover-foreground shadow-xl">
            <span className="font-heading text-4xl text-highlight"><CountUp value={profile.experienceYears.replace('years', 'Years')} /></span>
            <span className="border-l pl-3 text-sm font-semibold">Experience</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
