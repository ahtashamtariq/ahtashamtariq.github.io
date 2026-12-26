import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile } from '@/data/content'
import { cn } from '@/lib/utils'

const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']
const initials = profile.name.split(' ').map((w) => w[0]).join('')
const iconButton = 'grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-secondary'

/** The id of the section crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((label) => {
      const section = document.getElementById(label.toLowerCase())
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  const link = (label: string, pill: string) => {
    const current = active === label.toLowerCase()
    return (
      <a
        key={label}
        href={`#${label.toLowerCase()}`}
        aria-current={current ? 'location' : undefined}
        onClick={() => setOpen(false)}
        className={cn('relative rounded-full px-3 py-2 text-sm font-medium transition-colors', current ? 'text-primary-foreground' : 'hover:bg-secondary')}
      >
        {/* The highlight slides from link to link as you scroll. */}
        {current && <motion.span layoutId={pill} className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
        <span className="relative">{label}</span>
      </a>
    )
  }

  return (
    <header className="dark fixed inset-x-0 top-3 z-20 px-3 text-foreground">
      <nav aria-label="Main" className="mx-auto max-w-6xl rounded-3xl border border-primary/20 bg-background/95 p-2 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <a href="#home" aria-label={`${profile.name}, home`} className="flex min-h-10 items-center gap-2 px-1 font-heading text-xl">
            <span className="grid size-9 place-items-center rounded-full bg-primary font-sans text-sm font-bold text-primary-foreground">{initials}</span>
            <span className="lg:hidden xl:inline">{profile.name}</span>
          </a>
          <div className="hidden lg:flex">{links.map((l) => link(l, 'nav-pill'))}</div>
          <div className="flex gap-2">
            <a href="#contact" className="hidden h-10 items-center gap-1 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground sm:flex">
              Let’s talk <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <button
              type="button"
              className={`${iconButton} lg:hidden`}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && <div className="mt-2 grid gap-1 border-t pt-2 lg:hidden">{links.map((l) => link(l, 'menu-pill'))}</div>}
      </nav>
    </header>
  )
}
