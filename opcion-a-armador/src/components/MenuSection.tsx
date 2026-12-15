import { useState } from 'react'
import { Images } from 'lucide-react'
import {
  calzones,
  drinkGroups,
  formatCOP,
  lasanas,
  originalMenuPages,
  otros,
  pizzaLines,
  pizzaSizes,
} from '../data/business'
import { MenuModal } from './MenuModal'

function SectionTitle({
  title,
  note,
  id,
}: {
  title: string
  note?: string
  id?: string
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink/15 pb-3">
      <h3 id={id} className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink">
        {title}
      </h3>
      {note && <span className="text-xs font-extrabold text-tomato">{note}</span>}
    </div>
  )
}

export function MenuSection() {
  const [menuIndex, setMenuIndex] = useState<number | null>(null)

  return (
    <section id="carta" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[720px]">
            <p className="script-accent text-3xl text-tomato">La carta completa</p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-ink sm:text-6xl">
              Elige con los ojos y pide con antojo.
            </h2>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              Los mismos sabores de nuestra carta, organizados para que encuentres tu pizza en segundos.
              Tenemos tres tamaños y dos líneas: las de siempre y las de la casa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMenuIndex(0)}
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink/15 bg-paper px-5 py-3.5 text-sm font-extrabold text-ink transition-colors hover:border-basil hover:text-basil"
          >
            <Images className="h-4 w-4" aria-hidden="true" />
            Ver carta original
          </button>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pizzaLines.map((line) => (
            <article key={line.id} className="rounded-[1.75rem] border border-ink/10 bg-paper p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink">
                  Pizzas {line.name}
                </h3>
                <span className="script-accent text-2xl text-tomato">{line.script}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{line.blurb}</p>
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {pizzaSizes.map((size) => (
                  <div key={size.id} className="rounded-2xl bg-cream/80 p-3 sm:p-4">
                    <p className="text-xs font-extrabold text-basil">{size.name}</p>
                    <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.65rem]">
                      {formatCOP(size.price[line.id])}
                    </p>
                    <p className="mt-1 text-[0.7rem] font-bold leading-snug text-ink-soft">
                      {size.diameter} cm · {size.portions} porciones
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          <strong className="text-ink">Para combinar:</strong> a partir de 6 porciones (Mediana o Familiar)
          puedes elegir dos sabores de la misma línea, mitad y mitad.
        </p>

        <div className="mt-12 grid gap-12 border-t-2 border-ink/15 pt-12 lg:grid-cols-2 lg:gap-x-16">
          <div>
            {pizzaLines.map((line) => (
              <div key={line.id} className="mb-10 last:mb-0">
                <SectionTitle title={line.name} note="Precio según el tamaño" />
                <ul className="space-y-4">
                  {line.flavors.map((flavor) => {
                    const isStar = flavor.id === 'cinco-carnes' || flavor.id === 'de-la-casa'
                    return (
                      <li key={flavor.id} className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                            {flavor.name}
                          </h4>
                          {isStar && (
                            <span className="rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-extrabold text-ink">
                              {flavor.id === 'cinco-carnes' ? 'La más pedida' : 'La de la casa'}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{flavor.ingredients}</p>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <SectionTitle title="Calzones" note={`${formatCOP(23000)} c/u`} />
            <ul className="space-y-4">
              {calzones.map((item) => (
                <li key={item.id} className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0">
                  <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{item.name}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <SectionTitle title="Lasañas" note={`${formatCOP(23000)} c/u`} />
              <ul className="space-y-4">
                {lasanas.map((item) => (
                  <li key={item.id} className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0">
                    <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{item.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <SectionTitle title="Para picar" note={`${formatCOP(23000)}`} />
              <ul className="space-y-4">
                {otros.map((item) => (
                  <li key={item.id}>
                    <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{item.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <SectionTitle title="Bebidas" id="carta-bebidas" note="Para acompañar" />
              <ul className="space-y-4">
                {drinkGroups.map((group) => (
                  <li key={group.id} className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                        {group.name}
                      </h4>
                      {group.price !== undefined ? (
                        <p className="text-sm font-extrabold text-tomato">
                          {group.priceAlt
                            ? `${formatCOP(group.price)} / ${formatCOP(group.priceAlt)}`
                            : formatCOP(group.price)}
                        </p>
                      ) : (
                        <p className="text-xs font-extrabold italic text-basil">{group.priceNote}</p>
                      )}
                    </div>
                    {group.description && <p className="mt-0.5 text-xs font-bold text-ink-soft">{group.description}</p>}
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{group.variants.join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-paper p-5">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Bordes rellenos</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Queso, arequipe o guayaba. El recargo se confirma por WhatsApp según el tamaño de la pizza.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                Los precios marcados como “por confirmar” dependen de disponibilidad. Escríbenos por WhatsApp
                para confirmarlos junto con tu pedido.
              </p>
            </div>
          </div>
        </div>
      </div>

      <MenuModal
        pages={originalMenuPages}
        index={menuIndex}
        onChange={setMenuIndex}
        onClose={() => setMenuIndex(null)}
      />
    </section>
  )
}
