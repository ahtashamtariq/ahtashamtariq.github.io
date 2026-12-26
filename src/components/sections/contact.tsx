import { ArrowUpRight, BriefcaseBusiness, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import type { FormEvent } from 'react'
import { Particles } from '@/components/motion/particles'
import { Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { profile } from '@/data/content'

const roles = ['Senior Business Analyst', 'Technical Project Manager', 'IT Project Manager', 'Product Manager', 'Product Owner', 'Another role']

// wa.me takes the number as digits only, with the country code.
const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

/**
 * The form has no server behind it: it writes the message into the visitor's own
 * email app or WhatsApp, and they send it from there. Nothing is stored.
 */
function prepare(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement
  const data = new FormData(event.currentTarget)
  const subject = `${data.get('topic')} opportunity from ${data.get('name')}`
  const text = `Hi ${profile.name.split(' ')[0]},\n\n${data.get('message')}\n\n${data.get('name')}`
  if (button.value === 'whatsapp') window.open(`${whatsapp}?text=${encodeURIComponent(`${subject}\n\n${text}`)}`, '_blank', 'noreferrer')
  else window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
}

const field = 'mt-1.5 w-full rounded-xl border bg-foreground/5 px-3.5 py-2.5 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40'

export function Contact() {
  const items = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone
      ? [
          { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
          { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat with me', href: whatsapp },
        ]
      : []),
    { icon: BriefcaseBusiness, label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
    { icon: Download, label: 'Resume', value: 'Download CV', href: profile.cv, download: true },
  ]

  return (
    <section id="contact" className="dark relative overflow-hidden bg-background px-5 py-24 text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_26rem_at_15%_10%,color-mix(in_oklch,var(--glow)_26%,transparent),transparent_70%),radial-gradient(30rem_22rem_at_95%_90%,color-mix(in_oklch,var(--glow)_18%,transparent),transparent_70%)]" />
      <Particles />
      <div className="relative mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-5xl sm:text-6xl">
            Let’s talk about your <span className="text-highlight">role.</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            Hiring for business analysis, project or product management? Send me a message about the role.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value, href, download }) => (
              <li key={label} className={label === 'Email' || label === 'Phone' || label === 'Resume' ? 'sm:col-span-2' : undefined}>
                <a
                  href={href}
                  download={download}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  className="panel group flex h-full items-center gap-3 rounded-2xl p-4 transition duration-300 hover:glow motion-safe:hover:-translate-y-1"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted-foreground">{label}</span>
                    <span className="block text-sm font-semibold break-all sm:text-base">{value}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-highlight transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden className="size-4" /> {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={prepare} className="panel rounded-3xl p-6 sm:p-8">
            <h3 className="text-3xl">About the role</h3>
            <p className="mt-1 text-sm text-muted-foreground">Fill this in and it opens as a ready message for you to send.</p>
            <label className="mt-5 block text-sm font-semibold">
              Your name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Role you’re hiring for
              <select name="topic" className={`${field} [&>option]:bg-popover`}>
                {roles.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Role details
              <textarea name="message" required rows={4} className={field} />
            </label>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="submit" value="email" size="lg" className="h-12 flex-1 rounded-full px-6 text-base font-semibold">
                <Send aria-hidden /> Send by email
              </Button>
              {profile.phone && (
                <Button type="submit" value="whatsapp" variant="outline" size="lg" className="h-12 flex-1 rounded-full px-6 text-base font-semibold">
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </Button>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
