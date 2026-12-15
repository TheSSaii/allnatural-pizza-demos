import { Bike, CalendarCheck, Star, Wallet } from 'lucide-react'
import { business, formatCOP } from '../data/business'
import { assetUrl } from '../utils/asset'

const smallFacts = [
  { icon: Bike, title: 'Domicilio por WhatsApp', text: 'Confirma cobertura, costo y tiempo al escribirnos.' },
  { icon: CalendarCheck, title: 'Reservas para tu mesa', text: 'Agenda tu mesa para compartir en Copacabana.' },
  { icon: Wallet, title: 'Pago fácil', text: 'Efectivo, Nequi, Daviplata, transferencia y tarjetas.' },
]

export function Story() {
  return (
    <section id="nosotros" className="theme-dark relative overflow-hidden bg-ink py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full bg-basil/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-tomato/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-7 overflow-hidden rounded-[2.25rem_2.25rem_0.875rem_2.25rem] border border-cream/10">
            <img
              src={assetUrl('images/pizza-mesa.webp')}
              alt="Pizza artesanal servida en la mesa de All Natural, con un cliente disfrutando del restaurante al fondo."
              width={1100}
              height={1467}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-4">
            <div className="overflow-hidden rounded-[1rem_2.25rem_2.25rem_2.25rem] border border-cream/10">
              <img
                src={assetUrl('images/pizza-closeup.webp')}
                alt="Primer plano de una pizza artesanal con maicitos, pimentón, tocineta y albahaca."
                width={1100}
                height={613}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[2.25rem_2.25rem_2.25rem_1rem] border-4 border-cream/10">
              <img
                src={assetUrl('images/logo-square.webp')}
                alt="Logo ilustrado de All Natural Pizzería Artesanal."
                width={800}
                height={800}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-cream/15 bg-cream/5 p-4">
              <p className="script-accent text-2xl leading-none text-gold">Hecho en Copacabana</p>
              <p className="mt-2 text-xs leading-relaxed text-cream/65">
                Pizzas para compartir, con masa artesanal y recetas propias.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="script-accent text-3xl text-gold">Nuestra mesa</p>
          <h2 className="mt-2 max-w-[15ch] font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-cream sm:text-6xl">
            Un antojo de barrio, hecho con calma.
          </h2>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-cream/75 sm:text-lg">
            En All Natural la masa se trabaja a mano y cada pizza sale del horno al momento. Estamos en
            Copacabana, con mesas para compartir y domicilio por WhatsApp para cuando el plan es quedarse en casa.
          </p>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-cream/75">
            Si vienes con grupo, resérvanos la mesa. Si prefieres pedir, escríbenos y te confirmamos cobertura,
            tiempo y medio de pago.
          </p>

          <div className="mt-8 rounded-2xl border border-cream/15 bg-cream/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-sm font-extrabold text-cream">5,0 en Google</span>
              </div>
              <span className="text-xs font-bold text-cream/55">1 reseña en Google</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Reseña de <strong className="text-cream">{business.googleReviewer}</strong>: comida, servicio
              y ambiente con 5 de 5.
            </p>
          </div>

          <ul className="mt-8 space-y-4">
            {smallFacts.map((fact) => (
              <li key={fact.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream/10 text-gold">
                  <fact.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-cream">{fact.title}</p>
                  <p className="mt-0.5 text-sm text-cream/65">{fact.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-cream/60">
            Precio por persona reportado en Google: {formatCOP(60000)}–{formatCOP(80000)}.
          </p>
        </div>
      </div>
    </section>
  )
}
