import { Phone } from 'lucide-react'
import { business } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-20px_rgba(39,22,17,0.45)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <a
          href={`tel:+${business.phoneIntl}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-paper px-4 py-3 text-sm font-extrabold text-ink transition-colors hover:border-basil hover:text-basil"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>
        <a
          href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-[1.5] items-center justify-center gap-2 rounded-full bg-tomato px-4 py-3 text-sm font-extrabold text-paper transition-colors hover:bg-tomato-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Pedir por WhatsApp
        </a>
      </div>
    </div>
  )
}
