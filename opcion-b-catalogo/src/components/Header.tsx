import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { business } from '../data/business'
import { InstagramIcon } from './Icons'
import { assetUrl } from '../utils/asset'

interface HeaderProps {
  count: number
  onOpenTray: () => void
}

const navLinks = [
  { href: '#carta', label: 'La carta' },
  { href: '#favoritos', label: 'Favoritos' },
  { href: '#visitanos', label: 'Visítanos' },
]

export function Header({ count, onOpenTray }: HeaderProps) {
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
    <header className="theme-dark sticky top-0 z-40 border-b border-cream/10 bg-espresso/95 text-cream backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <img
            src={assetUrl('images/logo-square.webp')}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-xl border border-cream/15 object-cover"
          />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-xl font-extrabold tracking-[-0.04em] text-cream">
              ALL NATURAL
            </span>
            <span className="mt-1 block text-[0.68rem] font-bold text-mustard">
              Pizzería artesanal · Copacabana
            </span>
          </span>
          <span className="sr-only">— ir al inicio</span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-cream/70 transition-colors hover:text-mustard"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="All Natural en Instagram"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-mustard hover:text-mustard sm:flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenTray}
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-cream/20 px-3.5 text-sm font-extrabold text-cream transition-colors hover:border-mustard hover:text-mustard"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Tu pedido</span>
            <span className="sr-only sm:hidden">Tu pedido</span>
            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-extrabold ${
                count > 0 ? 'bg-red-deep text-cream' : 'bg-cream/10 text-cream/70'
              }`}
            >
              {count}
            </span>
            <span className="sr-only">{count === 1 ? 'producto. Abrir pedido' : 'productos. Abrir pedido'}</span>
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream transition-colors hover:border-mustard hover:text-mustard lg:hidden"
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
        <div id="mobile-nav" className="border-t border-cream/10 bg-espresso lg:hidden">
          <nav aria-label="Navegación móvil" className="mx-auto flex max-w-[1320px] flex-col px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3.5 font-display text-2xl font-bold tracking-[-0.03em] text-cream transition-colors hover:bg-cream/5 hover:text-mustard"
              >
                {link.label}
              </a>
            ))}
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-bold text-cream/70 transition-colors hover:bg-cream/5 hover:text-mustard"
            >
              <InstagramIcon className="h-4 w-4" />
              {business.instagramHandle}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
