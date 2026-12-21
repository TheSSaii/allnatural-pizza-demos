import { ArrowUp, MapPin } from 'lucide-react'
import { business } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'
import { assetUrl } from '../utils/asset'

export function Footer() {
  return (
    <footer className="theme-dark bg-ink pb-10 pt-16 text-cream">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 border-b border-cream/15 pb-10 md:grid-cols-[1.15fr_0.7fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={assetUrl('images/logo-square.webp')}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-full border-2 border-cream/15 object-cover"
              />
              <div>
                <p className="script-accent text-3xl leading-none text-gold">All Natural</p>
                <p className="mt-1 text-xs font-bold text-cream/60">Pizzería artesanal · Copacabana</p>
              </div>
            </div>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-cream/65">
              Pizza hecha a mano, para compartir en la mesa o pedir a domicilio por WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-extrabold text-cream">Recorre</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/65">
              <li><a href="#carta" className="transition-colors hover:text-gold">La carta</a></li>
              <li><a href="#armar" className="transition-colors hover:text-gold">Arma tu pizza</a></li>
              <li><a href="#nosotros" className="transition-colors hover:text-gold">Nosotros</a></li>
              <li><a href="#visitanos" className="transition-colors hover:text-gold">Visítanos y reserva</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-extrabold text-cream">Contacto</h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/65">
              <li>
                <a
                  href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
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
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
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
            <h2 className="text-sm font-extrabold text-cream">Horario</h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/65">
              {business.hours.map((range) => (
                <li key={range.label}>
                  <span className="block font-bold text-cream/85">{range.label}</span>
                  {range.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-4 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} All Natural · Pizzería Artesanal. Precios de referencia; confirma disponibilidad y recargos por WhatsApp.
            <span className="mt-1 block text-cream/45">
              Propuesta no oficial, sin afiliación con la marca; se retira a solicitud del negocio.
            </span>
          </p>
          <a href="#inicio" className="inline-flex w-fit items-center gap-2 font-bold text-cream/70 transition-colors hover:text-gold">
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
