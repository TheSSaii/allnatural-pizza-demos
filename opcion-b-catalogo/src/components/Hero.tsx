import { ArrowDown, CalendarCheck, Star } from 'lucide-react'
import { getOpenStatus } from '../utils/schedule'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { assetUrl } from '../utils/asset'

const reservationMessage =
  'Hola All Natural, quiero reservar una mesa. ¿Me confirman disponibilidad?'

const marqueeItems = [
  'Masa artesanal',
  'Horno caliente',
  'Copacabana',
  'Domicilio por WhatsApp',
  'Reservas para tu mesa',
  '5,0 en Google',
]

export function Hero() {
  const status = getOpenStatus()

  return (
    <section id="inicio" className="theme-dark relative overflow-hidden bg-espresso text-cream">
      <div
        className="pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-red/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-28 h-80 w-80 rounded-full bg-mustard/10 blur-3xl"
        aria-hidden="true"
      />
      <p
        className="script-accent pointer-events-none absolute -right-10 top-24 hidden select-none text-[19rem] leading-none text-cream/[0.035] xl:block"
        aria-hidden="true"
      >
        All Natural
      </p>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-20 lg:pt-16">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-cream/5 px-3.5 py-2 text-xs font-bold text-cream/80">
            <span
              className={`h-2 w-2 rounded-full ${status.isOpen ? 'bg-green' : 'bg-mustard'}`}
              aria-hidden="true"
            />
            {status.label} · {status.detail}
          </p>

          <h1 className="display-tight mt-6 font-display text-[4.1rem] font-extrabold uppercase text-cream sm:text-8xl lg:text-[7.2rem]">
            Hecha{' '}
            <span className="block text-red">a mano.</span>
          </h1>
          <p className="script-accent mt-3 text-4xl leading-none text-mustard sm:text-5xl">
            sin atajos, sin prisa.
          </p>

          <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-cream/75 sm:text-lg">
            Pizzería artesanal en Copacabana. Masa trabajada con calma, ingredientes de verdad y una carta
            para pedir a domicilio o reservar tu mesa por WhatsApp.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#carta"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-red-deep px-6 py-4 text-sm font-extrabold text-cream transition-colors hover:bg-red-dark"
            >
              Ver la carta
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(reservationMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/20 px-6 py-3.5 text-sm font-extrabold text-cream transition-colors hover:border-mustard hover:text-mustard"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Reservar mesa
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream/65">
            <span className="inline-flex items-center gap-1.5 font-bold text-cream">
              <Star className="h-4 w-4 fill-mustard text-mustard" aria-hidden="true" />
              5,0 en Google
              <span className="font-medium text-cream/65">· 1 reseña</span>
            </span>
            <span className="hidden h-4 w-px bg-cream/15 sm:block" aria-hidden="true" />
            <span>Domicilio y reservas por WhatsApp</span>
          </div>
        </div>

        <div className="relative mx-auto h-[470px] w-full max-w-[560px] animate-rise [animation-delay:120ms] sm:h-[560px] lg:h-[620px] lg:max-w-none">
          <div className="absolute right-0 top-0 h-[88%] w-[74%] overflow-hidden rounded-[2.5rem_2.5rem_0.75rem_2.5rem] bg-espresso-2 shadow-[0_36px_70px_-30px_rgba(0,0,0,0.8)]">
            <img
              src={assetUrl('images/hero-margherita.webp')}
              alt="Pizza artesanal con burrata, tomates cherry y albahaca sobre una tabla de madera, con el letrero de All Natural detrás."
              width={1100}
              height={1458}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute bottom-0 left-0 h-[44%] w-[54%] overflow-hidden rounded-[1.75rem] border-4 border-espresso bg-espresso-2 shadow-2xl">
            <img
              src={assetUrl('images/pizza-pepperoni.webp')}
              alt="Pizza De la Casa con pepperoni, pimentón, maíz dulce y albahaca, acompañada de una cerveza."
              width={738}
              height={885}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso via-espresso/75 to-transparent px-4 pb-3 pt-14"
              aria-hidden="true"
            />
            <p className="absolute bottom-3 left-4 font-display text-xl font-extrabold tracking-[-0.03em] text-cream">
              De la Casa
            </p>
          </div>

          <div className="absolute left-[2%] top-[7%] flex h-24 w-24 -rotate-6 flex-col items-center justify-center rounded-full bg-mustard text-espresso shadow-xl ring-4 ring-espresso sm:h-28 sm:w-28">
            <span className="font-display text-3xl font-extrabold leading-none tracking-[-0.04em] sm:text-4xl">5,0</span>
            <span className="mt-0.5 text-[0.65rem] font-extrabold">en Google ★</span>
          </div>

          <div className="absolute right-2 top-5 rotate-3 rounded-full bg-green-deep px-4 py-2 text-xs font-extrabold text-cream shadow-lg sm:right-4 sm:top-6">
            Domicilio por WhatsApp
          </div>

          <p className="script-accent absolute bottom-4 right-2 rotate-[-4deg] text-3xl text-mustard sm:right-4">
            para compartir
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden border-y-2 border-espresso bg-red-deep py-3.5 text-cream" aria-hidden="true">
        <div className="marquee-track flex w-max animate-marquee">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="flex items-center gap-6 pr-6 font-display text-sm font-extrabold uppercase tracking-[0.12em] sm:text-base"
                >
                  {item}
                  <span className="text-mustard">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
