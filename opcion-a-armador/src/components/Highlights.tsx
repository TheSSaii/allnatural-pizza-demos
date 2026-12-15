import { ArrowRight } from 'lucide-react'
import { formatCOP } from '../data/business'
import { assetUrl } from '../utils/asset'

export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="bg-cream pb-20 pt-4 sm:pb-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="script-accent text-3xl text-tomato">Lo que sale del horno</p>
            <h2
              id="highlights-title"
              className="mt-2 max-w-[18ch] font-display text-4xl font-semibold leading-[0.98] tracking-[-0.03em] text-ink sm:text-5xl"
            >
              Antojos que se piden solos.
            </h2>
          </div>
          <a
            href="#carta"
            className="group inline-flex w-fit items-center gap-2 text-sm font-extrabold text-basil transition-colors hover:text-basil-dark"
          >
            Ver la carta completa
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <article className="relative min-h-[500px] overflow-hidden rounded-[2.25rem_2.25rem_2.25rem_0.875rem] bg-ink lg:col-span-7 lg:row-span-2">
            <img
              src={assetUrl('images/pizza-5-carnes.webp')}
              alt="Pizza 5 Carnes de All Natural con jamón, pepperoni, salami, cabano y tocineta."
              width={900}
              height={829}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream sm:p-8">
              <p className="inline-flex rounded-full bg-gold px-3.5 py-1.5 text-xs font-extrabold text-ink">
                De la Casa · Familiar {formatCOP(63500)}
              </p>
              <h3 className="mt-4 font-display text-5xl font-semibold leading-none tracking-[-0.03em] sm:text-6xl">
                5 Carnes
              </h3>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-cream/80 sm:text-base">
                Jamón, pepperoni, salami, cabano y tocineta sobre base de tomate y queso mozzarella.
              </p>
              <a
                href="#armar"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-gold"
              >
                Armar la mía
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="flex min-h-[230px] flex-col justify-between rounded-[2.25rem_0.875rem_2.25rem_2.25rem] bg-basil p-6 text-paper sm:p-8 lg:col-span-5">
            <div>
              <p className="script-accent text-3xl text-cream">Recetas propias</p>
              <h3 className="mt-2 max-w-[16ch] font-display text-4xl font-semibold leading-[0.98] tracking-[-0.03em]">
                Ocho formas de pedirla de la casa.
              </h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Georgia', 'Artemisa', '5 Quesos', 'La Paisa', 'La Cremosa'].map((name) => (
                <span key={name} className="rounded-full border border-paper/25 px-3 py-1.5 text-xs font-bold text-paper/90">
                  {name}
                </span>
              ))}
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            <article className="overflow-hidden rounded-[1.25rem_2.25rem_2.25rem_2.25rem] border border-ink/10 bg-paper">
              <img
                src={assetUrl('images/pizza-closeup.webp')}
                alt="Pizza artesanal con maicitos, pimentón, tocineta y albahaca."
                width={1100}
                height={613}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  Calzones y lasañas
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  Horneadas al momento, con salsa de la casa. Desde {formatCOP(23000)}.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[2.25rem_2.25rem_1.25rem_2.25rem] bg-gold p-5 text-ink">
              <div>
                <p className="script-accent text-3xl text-basil-dark">Para acompañar</p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
                  Sodas, limonadas y jugos.
                </h3>
              </div>
              <ul className="mt-5 space-y-1.5 text-sm font-semibold text-ink/80">
                <li>Sodas de la casa · {formatCOP(9000)}</li>
                <li>Limonadas · {formatCOP(9000)}</li>
                <li>Jugos naturales · desde {formatCOP(6500)}</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
