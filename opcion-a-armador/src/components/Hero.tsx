import { ArrowDown, CalendarHeart, Clock3, Star } from 'lucide-react'
import { getOpenStatus } from '../utils/schedule'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { assetUrl } from '../utils/asset'

const reservationMessage =
  'Hola All Natural, quiero reservar una mesa. ¿Me confirman disponibilidad?'

export function Hero() {
  const status = getOpenStatus()

  return (
    <section id="inicio" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -left-28 top-32 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-basil/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
          <div className="animate-rise">
            <p className="flex items-center gap-3 text-sm font-extrabold text-basil">
              <span className="h-px w-8 bg-basil" aria-hidden="true" />
              Pizzería artesanal en Copacabana
            </p>

            <h1 className="mt-6 max-w-[12ch] font-display text-[3.45rem] font-semibold leading-[0.92] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5.35rem]">
              La pizza se toma su tiempo.{' '}
              <span className="mt-1 block italic text-tomato">Tú también.</span>
            </h1>

            <p className="mt-7 max-w-[54ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              En All Natural amasamos, estiramos y horneamos cada pizza al momento.
              Pídela a domicilio por WhatsApp o resérvanos una mesa y déjate consentir.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#armar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-tomato px-6 py-4 text-sm font-extrabold text-paper transition-colors hover:bg-tomato-dark"
              >
                Arma tu pizza
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(reservationMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-paper/60 px-6 py-3.5 text-sm font-extrabold text-ink transition-colors hover:border-basil hover:bg-paper hover:text-basil"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Reservar mesa
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                    status.isOpen ? 'bg-basil' : 'bg-tomato'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-extrabold text-ink">{status.label}</p>
                  <p className="text-sm text-ink-soft">{status.detail}</p>
                </div>
              </div>
              <div className="hidden h-9 w-px bg-ink/15 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <p className="text-sm font-bold text-ink">
                  5,0 en Google <span className="font-medium text-ink-soft">· 1 reseña</span>
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] animate-rise [animation-delay:120ms] lg:max-w-none">
            <div
              className="absolute -right-2 top-10 hidden h-[86%] w-[86%] rounded-[3.5rem_1.25rem_3.5rem_1.25rem] bg-tomato sm:block"
              aria-hidden="true"
            />
            <div className="relative ml-auto w-[92%] sm:w-[88%]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem_3rem_1rem_3rem] border-[10px] border-paper bg-crumb shadow-[0_32px_60px_-28px_rgba(39,22,17,0.55)]">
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

              <div className="absolute -right-2 -top-5 h-24 w-24 -rotate-6 overflow-hidden rounded-full border-4 border-paper shadow-lg sm:-right-5 sm:-top-7 sm:h-32 sm:w-32">
                <img
                  src={assetUrl('images/logo-square.webp')}
                  alt="Logo de All Natural Pizzería Artesanal"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-7 -left-3 w-[220px] -rotate-2 rounded-2xl border border-ink/10 bg-paper p-4 shadow-[0_18px_40px_-22px_rgba(39,22,17,0.5)] sm:-left-8 sm:w-[250px] sm:p-5">
                <p className="script-accent text-[2rem] leading-none text-tomato">Hecho a mano</p>
                <p className="mt-2 text-sm font-medium leading-snug text-ink-soft">
                  Masa trabajada con calma, horno caliente y porciones para compartir.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-extrabold text-basil">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrimos todos los días desde las 4:00 p.m.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-t border-ink/15 pt-6 sm:grid-cols-3 sm:gap-8">
          {[
            ['Masa artesanal', 'Cada pizza se estira y se hornea al momento.'],
            ['Domicilio por WhatsApp', 'Pides en un minuto y confirmamos cobertura.'],
            ['Reservas para tu mesa', 'Mesas para compartir en Copacabana.'],
          ].map(([title, text]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tomato" aria-hidden="true" />
              <div>
                <p className="text-sm font-extrabold text-ink">{title}</p>
                <p className="mt-0.5 text-sm text-ink-soft">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
