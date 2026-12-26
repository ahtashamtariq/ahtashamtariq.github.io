import { ArrowUpRight, BriefcaseBusiness, CircleCheck, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Particles } from '@/components/motion/particles'
import { Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { profile } from '@/data/content'

const roles = ['Senior Business Analyst', 'Technical Project Manager', 'IT Project Manager', 'Product Manager', 'Product Owner', 'Another role']

// wa.me takes the number as digits only, with the country code.
const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

type Status = 'idle' | 'sending' | 'sent' | 'failed'

/**
 * The form is posted to Web3Forms, which emails it to the owner. WhatsApp
 * instead opens the message ready-written in the visitor's own app.
 */
async function prepare(event: FormEvent<HTMLFormElement>, setStatus: (status: Status) => void) {
  event.preventDefault()
  const form = event.currentTarget
  const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
  const data = new FormData(form)
  const subject = `${data.get('topic')} opportunity from ${data.get('name')}`

  if (button?.value === 'whatsapp') {
    const text = `${subject}\n\nHi ${profile.name.split(' ')[0]},\n\n${data.get('message')}\n\n${data.get('name')}`
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer')
    return
  }

  setStatus('sending')
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: profile.formKey,
        subject,
        name: data.get('name'),
        email: data.get('email'), // Replies go to the visitor.
        role: data.get('topic'),
        message: data.get('message'),
        botcheck: data.has('botcheck'),
      }),
      signal: AbortSignal.timeout(30_000), // Never leave the button stuck on "Sending".
    })
    if (!(await response.json()).success) throw new Error('not accepted')
    form.reset()
    setStatus('sent')
  } catch {
    setStatus('failed') // What was typed stays in the form.
  }
}

const field = 'mt-1.5 w-full rounded-xl border bg-foreground/5 px-4 py-3 text-base font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/40'

/** Confirms a message really was accepted. The native dialog handles focus and Escape. */
function SentPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open && !ref.current!.open) ref.current!.showModal()
    if (!open && ref.current!.open) ref.current!.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="sent-title"
      onClose={onClose}
      className="modal m-auto w-[min(24rem,calc(100%-2rem))] rounded-3xl border border-primary/40 bg-popover p-8 text-center text-foreground shadow-2xl backdrop:bg-black/70"
    >
      <CircleCheck aria-hidden className="mx-auto size-16 text-highlight" />
      <h3 id="sent-title" className="mt-4 text-3xl">Sent successfully</h3>
      <p className="mt-2 text-muted-foreground">Thank you. Your message has been sent, and I will reply by email.</p>
      <Button size="lg" className="mt-6 h-12 w-full rounded-full text-base font-semibold" onClick={() => ref.current?.close()}>
        Close
      </Button>
    </dialog>
  )
}

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const items = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone
      ? [
          { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
          { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat with me', href: whatsapp },
        ]
      : []),
    { icon: BriefcaseBusiness, label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
  ]

  return (
    <section id="contact" className="dark relative overflow-hidden bg-background px-5 py-24 text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_26rem_at_15%_10%,color-mix(in_oklch,var(--glow)_26%,transparent),transparent_70%),radial-gradient(30rem_22rem_at_95%_90%,color-mix(in_oklch,var(--glow)_18%,transparent),transparent_70%)]" />
      <Particles />
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <h2 className="text-5xl sm:text-6xl">
            Let’s talk about your <span className="text-highlight">role.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Hiring for business analysis, project or product management? Send me a message about the role.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[2fr_3fr]">
          <Reveal className="h-full">
            {/* Every direct way to reach me, in one card. */}
            <div className="panel flex h-full flex-col rounded-3xl p-4 sm:p-6">
              <h3 className="px-2 text-3xl">Contact details</h3>
              <ul className="mt-3 divide-y">
                {items.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                      className="group flex items-center gap-3 rounded-2xl px-2 py-3.5 transition-colors hover:bg-primary/10"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-highlight transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{label}</span>
                        <span className="block text-sm font-semibold break-words sm:text-base">{value}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted-foreground transition group-hover:text-highlight motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <Button asChild variant="outline" size="lg" className="h-12 w-full rounded-full text-base font-semibold">
                  <a href={profile.cv} download>
                    <Download aria-hidden /> Download CV
                  </a>
                </Button>
                <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <MapPin aria-hidden className="size-4" /> {profile.location}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <form onSubmit={(event) => prepare(event, setStatus)} className="panel h-full rounded-3xl p-6 sm:p-8">
              <h3 className="text-3xl">Send a message</h3>
              <p className="mt-1 text-sm text-muted-foreground">Fill this in and press Send. I will reply by email.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Your name
                  <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
                </label>
                <label className="block text-sm font-semibold">
                  Your email
                  <input name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={field} />
                </label>
              </div>
              {/* A trap for spam robots: people never see or tick it. */}
              <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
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
                <textarea name="message" required rows={5} placeholder="Company, responsibilities, location…" className={field} />
              </label>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button type="submit" value="email" size="lg" disabled={status === 'sending'} className="h-12 rounded-full px-6 text-base font-semibold sm:flex-[2]">
                  <Send aria-hidden /> {status === 'sending' ? 'Sending…' : 'Send message'}
                </Button>
                {profile.phone && (
                  <Button type="submit" value="whatsapp" variant="outline" size="lg" className="h-12 rounded-full px-6 text-base font-semibold sm:flex-1">
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </Button>
                )}
              </div>
              <p role="status" className="mt-3 text-sm font-semibold text-highlight empty:hidden">
                {status === 'failed' && `Sorry, it could not be sent. Please email ${profile.email} or use WhatsApp.`}
              </p>
            </form>
            <SentPopup open={status === 'sent'} onClose={() => setStatus('idle')} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
