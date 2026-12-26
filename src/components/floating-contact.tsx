import { useEffect, useState, type CSSProperties } from 'react'
import { Mail, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { profile } from '@/data/content'
import { cn } from '@/lib/utils'

/** Call, WhatsApp and email buttons that stay on the right while the visitor scrolls. */
export function FloatingContact() {
  // On smaller screens the buttons would cover content, and the contact section
  // already has its own, so they step aside in both places.
  const [tucked, setTucked] = useState(true)
  useEffect(() => {
    const update = () => {
      const contact = document.getElementById('contact')
      setTucked(window.scrollY < window.innerHeight * 0.6 || (!!contact && contact.getBoundingClientRect().top < window.innerHeight * 0.75))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // The call and WhatsApp buttons are hidden when there is no phone number.
  const links = [
    ...(profile.phone
      ? [
          { icon: Phone, label: 'Call', name: 'Call me', href: `tel:${profile.phone.replaceAll(' ', '')}`, color: 'bg-[#1668dc] text-white' },
          // wa.me takes the number as digits only, with the country code.
          { icon: WhatsAppIcon, label: 'WhatsApp', name: 'Chat with me on WhatsApp', href: `https://wa.me/${profile.phone.replace(/\D/g, '')}`, color: 'bg-[#25d366] text-white', ring: 'bg-[#25d366]' },
        ]
      : []),
    { icon: Mail, label: 'Email', name: 'Send me an email', href: `mailto:${profile.email}`, color: 'bg-primary text-primary-foreground' },
  ]

  return (
    <ul aria-label="Quick contact" className={cn('transition-opacity duration-300 fixed right-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 flex flex-col gap-3 sm:right-5', tucked && 'max-xl:invisible max-xl:opacity-0')}>
      {links.map(({ icon: Icon, label, name, href, color, ring }, i) => (
        // Each button starts a little after the one above, so they do not move as one block.
        <li key={label} className="float-button relative" style={{ '--delay': `${0.3 + i * 0.2}s` } as CSSProperties}>
          {ring && <span aria-hidden className={cn('float-ring pointer-events-none absolute inset-0 rounded-full opacity-0', ring)} />}
          <a
            href={href}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            aria-label={name}
            className={cn('group relative grid size-11 place-items-center rounded-full shadow-lg ring-1 ring-black/10 transition-transform duration-200 motion-safe:hover:scale-110 sm:size-14', color)}
          >
            <Icon aria-hidden className="size-5 sm:size-6" />
            {/* Name of the button, shown to the left on hover or keyboard focus. */}
            <span aria-hidden className="pointer-events-none absolute right-full mr-3 rounded-full border bg-popover px-3 py-1 text-sm font-semibold whitespace-nowrap text-foreground opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
