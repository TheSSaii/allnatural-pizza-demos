import { ArrowRight, Plus } from 'lucide-react'
import { formatCOP, pizzaSizes, type PizzaLineId, type SizeId } from '../data/business'
import type { OrderLine } from '../hooks/useOrder'
import { assetUrl } from '../utils/asset'

interface FeaturedProps {
  onAdd: (line: Omit<OrderLine, 'qty'>) => void
}

interface FeaturedItem {
  itemId: string
  lineId: PizzaLineId
  sizeId: SizeId
  title: string
  description: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  badge: string
}

const featuredItems: FeaturedItem[] = [
  {
    itemId: 'casa-cinco-carnes',
    lineId: 'casa',
    sizeId: 'familiar',
    title: '5 Carnes',
    description: 'Jamón, pepperoni, salami, cabano y tocineta sobre base de tomate y queso mozzarella.',
    image: assetUrl('images/pizza-5-carnes.webp'),
    imageAlt: 'Pizza 5 Carnes de All Natural recién salida del horno.',
    imageWidth: 900,
    imageHeight: 829,
    badge: 'De la Casa',
  },
  {
    itemId: 'tradicionales-napolitana',
    lineId: 'tradicionales',
    sizeId: 'mediana',
    title: 'Napolitana',
    description: 'Base de tomate, queso mozzarella, tomate y albahaca. La clásica que siempre suma.',
    image: assetUrl('images/hero-margherita.webp'),
    imageAlt: 'Pizza Napolitana con albahaca fresca, tomates cherry y burrata sobre una tabla de madera.',
    imageWidth: 1100,
    imageHeight: 1458,
    badge: 'Tradicional',
  },
  {
    itemId: 'casa-de-la-casa',
    lineId: 'casa',
    sizeId: 'familiar',
    title: 'De la Casa',
    description: 'Pepperoni, cabano, salami, albahaca, pimentón, maíz dulce y un toque de balsámico.',
    image: assetUrl('images/pizza-pepperoni.webp'),
    imageAlt: 'Pizza De la Casa con pepperoni, pimentón, maíz y albahaca, acompañada de una cerveza.',
    imageWidth: 738,
    imageHeight: 885,
    badge: 'La de la casa',
  },
]

export function Featured({ onAdd }: FeaturedProps) {
  function handleAdd(item: FeaturedItem) {
    const size = pizzaSizes.find((option) => option.id === item.sizeId)
    if (!size) return
    onAdd({
      key: `pizza-${item.itemId}|${size.id}`,
      name: `Pizza ${item.title}`,
      detail: `${size.name} · ${size.diameter} cm · ${size.portions} porciones`,
      unitPrice: size.price[item.lineId],
    })
  }

  return (
    <section id="favoritos" className="theme-dark bg-espresso py-20 text-cream sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="script-accent text-4xl text-mustard">Los que más salen</p>
            <h2 className="display-tight mt-2 max-w-[14ch] font-display text-5xl font-extrabold text-cream sm:text-7xl">
              Tres favoritas de la casa.
            </h2>
          </div>
          <div className="max-w-[46ch]">
            <p className="text-base leading-relaxed text-cream/70">
              Si es tu primera vez, empieza por aquí. Y si ya nos conoces, igual se antojan.
            </p>
            <a
              href="#carta"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-mustard transition-colors hover:text-cream"
            >
              Ver toda la carta
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item, index) => {
            const size = pizzaSizes.find((option) => option.id === item.sizeId)
            if (!size) return null
            const price = size.price[item.lineId]
            return (
              <article
                key={item.itemId}
                className={`group relative flex min-h-[470px] flex-col justify-end overflow-hidden rounded-[2rem] bg-espresso-2 p-6 sm:min-h-[520px] ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-espresso/5"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-5 rounded-full bg-mustard px-3.5 py-1.5 text-xs font-extrabold text-espresso">
                  {item.badge}
                </span>

                <div className="relative">
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-mustard">
                    {size.name} · {size.diameter} cm
                  </p>
                  <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.04em] text-cream sm:text-5xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-cream/75">{item.description}</p>
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-extrabold text-espresso transition-colors hover:bg-mustard"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Pizza {item.title}: </span>
                    Agregar {size.name} · {formatCOP(price)}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
