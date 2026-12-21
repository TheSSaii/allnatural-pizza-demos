import { ArrowUp, MapPin } from 'lucide-react'
import { business } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { assetUrl } from '../utils/asset'

export function Footer() {
  return (
    <footer className="theme-dark border-t border-cream/10 bg-espresso pb-10 pt-16 text-cream">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 border-b border-cream/10 pb-10 md:grid-cols-[1.2fr_0.6fr_0.85fr_0.85fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={assetUrl('images/logo-square.webp')}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-xl border border-cream/15 object-cover"
              />
              <div>
                <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.045em] text-cream">
                  ALL NATURAL
                </p>
                <p className="mt-1 text-xs font-bold text-mustard">Pizzería artesanal · Copacabana</p>
              </div>
            </div>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-cream/60">
              Pizza hecha a mano, para compartir en la mesa o pedir a domicilio por WhatsApp. Masa artesanal,
              ingredientes de verdad y recetas propias.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribir a All Natural por WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-mustard hover:text-mustard"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="All Natural en Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-mustard hover:text-mustard"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-cream">Recorre</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/60">
              <li><a href="#carta" className="transition-colors hover:text-mustard">La carta</a></li>
              <li><a href="#favoritos" className="transition-colors hover:text-mustard">Favoritos</a></li>
              <li><a href="#visitanos" className="transition-colors hover:text-mustard">Visítanos</a></li>
              <li><a href="#reserva" className="transition-colors hover:text-mustard">Reservar mesa</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-cream">Contacto</h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/60">
              <li>
                <a
                  href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-cream/80 transition-colors hover:text-mustard"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-mustard"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {business.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{business.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-cream">Horario</h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/60">
              {business.hours.map((range) => (
                <li key={range.label}>
                  <span className="block font-bold text-cream/85">{range.label}</span>
                  {range.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-cream/65">
              Domicilio y reservas por WhatsApp. Todos los medios de pago.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-4 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} All Natural · Pizzería Artesanal. Precios de referencia; confirma
            disponibilidad y recargos por WhatsApp.
            <span className="mt-1 block text-cream/45">
              Propuesta no oficial, sin afiliación con la marca; se retira a solicitud del negocio.
            </span>
          </p>
          <a href="#inicio" className="inline-flex w-fit items-center gap-2 font-bold text-cream/70 transition-colors hover:text-mustard">
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
