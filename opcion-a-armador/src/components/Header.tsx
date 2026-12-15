import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { business } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'
import { assetUrl } from '../utils/asset'

const navLinks = [
  { href: '#carta', label: 'La carta' },
  { href: '#armar', label: 'Arma tu pizza' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#visitanos', label: 'Visítanos' },
]

const orderMessage = 'Hola All Natural, quiero hacer un pedido. ¿Me ayudan?'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <img
            src={assetUrl('images/logo-square.webp')}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full border-2 border-paper object-cover shadow-sm ring-1 ring-tomato/30"
          />
          <span className="min-w-0 leading-none">
            <span className="script-accent block text-[1.9rem] text-tomato">All Natural</span>
            <span className="mt-0.5 block pl-0.5 text-[0.7rem] font-bold text-basil">
              Pizzería artesanal
            </span>
          </span>
          <span className="sr-only">— ir al inicio</span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-ink/75 transition-colors hover:text-tomato"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-tomato px-5 py-3 text-sm font-bold text-paper transition-colors hover:bg-tomato-dark sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pedir por WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:border-tomato hover:text-tomato lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-ink/10 bg-paper lg:hidden">
          <nav aria-label="Navegación móvil" className="mx-auto flex max-w-[1240px] flex-col px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3.5 font-display text-xl font-semibold text-ink transition-colors hover:bg-cream hover:text-tomato"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-tomato px-5 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-tomato-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pedir por WhatsApp · {business.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
