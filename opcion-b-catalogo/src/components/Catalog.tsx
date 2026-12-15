import { useMemo, useState } from 'react'
import {
  catalogItems,
  categories,
  originalMenuPages,
  type CategoryFilter,
} from '../data/business'
import type { OrderLine } from '../hooks/useOrder'
import { MenuModal } from './MenuModal'
import { ProductCard } from './ProductCard'

interface CatalogProps {
  onAdd: (line: Omit<OrderLine, 'qty'>) => void
}

const categoryIds = new Set<string>(categories.map((category) => category.id))

function getInitialFilter(): CategoryFilter {
  if (typeof window === 'undefined') return 'pizzas'
  const value = new URLSearchParams(window.location.search).get('cat')
  return value && categoryIds.has(value) ? (value as CategoryFilter) : 'pizzas'
}

export function Catalog({ onAdd }: CatalogProps) {
  const [active, setActive] = useState<CategoryFilter>(getInitialFilter)
  const [menuIndex, setMenuIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (active === 'todo' ? catalogItems : catalogItems.filter((item) => item.category === active)),
    [active],
  )

  function changeFilter(next: CategoryFilter) {
    setActive(next)
    const url = new URL(window.location.href)
    if (next === 'todo') {
      url.searchParams.delete('cat')
    } else {
      url.searchParams.set('cat', next)
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  return (
    <section id="carta" className="theme-light relative bg-cream py-20 text-ink sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="script-accent text-4xl text-red">La carta</p>
            <h2 className="display-tight mt-2 font-display text-5xl font-extrabold text-ink sm:text-7xl">
              Elige. Antoja. Pide.
            </h2>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              Toda la carta en un solo lugar, con nombres claros y precios actuales. Agrega lo que quieras
              a tu pedido y envíalo por WhatsApp; también puedes pedir un producto directo.
            </p>
          </div>
          <div className="max-w-[330px] rounded-2xl border-2 border-ink/10 bg-paper p-4 text-sm leading-relaxed text-ink-soft">
            <p>
              <strong className="text-ink">Tres tamaños:</strong> Personal (22 cm), Mediana (30 cm) y
              Familiar (35 cm).
            </p>
            <p className="mt-2">
              <strong className="text-ink">Para compartir:</strong> desde 6 porciones puedes combinar dos
              sabores de la misma línea.
            </p>
          </div>
        </div>

        <div className="sticky top-[76px] z-20 -mx-5 mt-8 border-y-2 border-ink/10 bg-cream/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div
            className="hide-scrollbar flex items-center gap-2 overflow-x-auto"
            role="group"
            aria-label="Filtrar la carta por categoría"
          >
            {categories.map((category) => {
              const selected = category.id === active
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => changeFilter(category.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full border-2 px-4 py-2.5 text-sm font-extrabold transition-colors ${
                    selected
                      ? 'border-espresso bg-espresso text-cream'
                      : 'border-ink/15 bg-paper text-ink hover:border-red hover:text-red-deep'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-ink-soft" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'opción' : 'opciones'} en esta categoría
          </p>
          <p className="text-xs font-semibold text-ink-soft">Precios en pesos colombianos (COP).</p>
        </div>

        <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>

        <div className="theme-dark mt-16 grid gap-7 rounded-[2rem] bg-espresso p-6 text-cream sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="script-accent text-4xl text-mustard">La carta de siempre</p>
            <h3 className="display-tight mt-2 max-w-[15ch] font-display text-4xl font-extrabold text-cream sm:text-5xl">
              También puedes verla tal cual la imprimimos.
            </h3>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-cream/65">
              Cuatro páginas con nuestra carta original. Tócalas para verlas en grande; en la carta de
              arriba los nombres y tamaños están organizados para pedir más fácil.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {originalMenuPages.map((page, index) => (
              <button
                key={page.src}
                type="button"
                onClick={() => setMenuIndex(index)}
                aria-label={`Abrir página original: ${page.title}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl border-2 border-cream/15 bg-paper text-left transition-colors hover:border-mustard"
              >
                <img
                  src={page.src}
                  alt=""
                  width={page.width}
                  height={page.height}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute inset-x-0 bottom-0 bg-espresso/90 px-2 py-1.5 text-center text-[0.68rem] font-extrabold text-cream">
                  {page.title}
                </span>
              </button>
            ))}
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
