import { MotionConfig } from 'motion/react'
import { FloatingContact } from '@/components/floating-contact'
import { More } from '@/components/more'
import { Reveal } from '@/components/motion/reveal'
import { ScrollLine } from '@/components/motion/scroll-line'
import { ScrollEffects } from '@/components/motion/scroll-effects'
import { ProjectsSection } from '@/components/projects/projects-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Recommendations } from '@/components/sections/recommendations'
import { Navbar } from '@/components/sections/navbar'
import { Section } from '@/components/sections/section'
import { education, experience, profile, projects } from '@/data/content'

const year = new Date().getFullYear()

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
        <ScrollEffects />
        <a href="#about" className="sr-only rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">
          Skip to content
        </a>
        <Navbar />
        <main>
          <Hero />

          <Section id="about" title="Turning needs into" highlight="products.">
            <Reveal>
              <div className="max-w-3xl space-y-4 text-lg leading-relaxed">
                {profile.about.map((p) => <p key={p}>{p}</p>)}
                <p className="text-base text-muted-foreground">Industries: {profile.industries}</p>
              </div>
            </Reveal>
          </Section>

          <Section id="experience" title="My" highlight="Experience">
            <ScrollLine>
            <ol className="space-y-8">
              {experience.map((job, i) => (
                <li key={job.company}>
                  <Reveal>
                  <p className="text-sm text-muted-foreground">{job.period} · {job.place}</p>
                  <h3 className="mt-1 text-xl font-bold">{job.role}</h3>
                  <p className="font-medium text-highlight">{job.company}</p>
                  <More label="Responsibilities" open={i === 0}>
                    <ul className="list-disc space-y-1 pl-5">
                      {job.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </More>
                  </Reveal>
                </li>
              ))}
            </ol>
            </ScrollLine>
          </Section>

          <Section id="projects" title="Selected work /" highlight="Featured projects." dark>
            <ProjectsSection projects={projects} />
          </Section>

          <Recommendations />

          <Section id="skills" title="My skills and" highlight="services.">
            <SkillsSection />
          </Section>

          <Section id="education" title="My" highlight="Education">
            <div className="grid gap-4 md:grid-cols-2">
              {education.map((item) => (
                <div key={item.degree} className="panel rounded-3xl p-6">
                  <p className="text-sm text-muted-foreground">{item.period}</p>
                  <h3 className="text-xl font-bold">{item.degree}</h3>
                  <p className="font-medium">{item.school}</p>
                  {item.note && <p className="mt-2 max-w-2xl text-muted-foreground">{item.note}</p>}
                </div>
              ))}
            </div>
          </Section>

          <Contact />
        </main>

        <FloatingContact />

        <footer className="dark border-t bg-background px-5 pt-6 pb-24 text-center text-sm text-muted-foreground sm:pb-6">© {year} {profile.name}</footer>
    </MotionConfig>
  )
}
