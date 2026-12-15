import { Phone } from 'lucide-react'
import { business, formatCOP } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

interface MobileBarProps {
  count: number
  subtotal: number
  onOpenTray: () => void
}

export function MobileBar({ count, subtotal, onOpenTray }: MobileBarProps) {
  return (
    <div className="theme-dark fixed inset-x-0 bottom-0 z-30 border-t border-cream/10 bg-espresso/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-14px_36px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <a
          href={`tel:+${business.phoneIntl}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-cream/20 px-4 py-3 text-sm font-extrabold text-cream transition-colors hover:border-mustard hover:text-mustard"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>

        {count > 0 ? (
          <button
            type="button"
            onClick={onOpenTray}
            className="inline-flex flex-[1.7] items-center justify-center gap-2 rounded-full bg-mustard px-4 py-3 text-sm font-extrabold text-espresso transition-colors hover:bg-cream"
          >
            Ver pedido ({count}) · {formatCOP(subtotal)}
          </button>
        ) : (
          <a
            href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-[1.7] items-center justify-center gap-2 rounded-full bg-red-deep px-4 py-3 text-sm font-extrabold text-cream transition-colors hover:bg-red-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pedir por WhatsApp
          </a>
        )}
      </div>
    </div>
  )
}
