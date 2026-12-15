import { useState } from 'react'
import { Plus } from 'lucide-react'
import {
  formatCOP,
  pizzaSizes,
  type CatalogItem,
  type SizeId,
} from '../data/business'
import type { OrderLine } from '../hooks/useOrder'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

interface ProductCardProps {
  item: CatalogItem
  onAdd: (line: Omit<OrderLine, 'qty'>) => void
}

const accentByCategory: Record<CatalogItem['category'], string> = {
  pizzas: 'border-t-red',
  casa: 'border-t-green',
  calzones: 'border-t-mustard',
  lasanas: 'border-t-mustard',
  picar: 'border-t-red',
  bebidas: 'border-t-green',
}

const labelToneByCategory: Record<CatalogItem['category'], string> = {
  pizzas: 'text-red-deep',
  casa: 'text-green-deep',
  calzones: 'text-ink-soft',
  lasanas: 'text-ink-soft',
  picar: 'text-red-deep',
  bebidas: 'text-green-deep',
}

export function ProductCard({ item, onAdd }: ProductCardProps) {
  const [sizeId, setSizeId] = useState<SizeId>('mediana')
  const [variant, setVariant] = useState(item.variants?.[0] ?? '')
  const [priceIndex, setPriceIndex] = useState(0)

  const isPizza = item.kind === 'pizza'
  const isDrink = item.kind === 'drink'
  const title = item.category === 'lasanas' ? `Lasaña ${item.name}` : item.name

  const size = isPizza
    ? (pizzaSizes.find((option) => option.id === sizeId) ?? pizzaSizes[1])
    : null
  const activeVariant = item.variants?.includes(variant) ? variant : (item.variants?.[0] ?? '')
  const priceOption = item.priceOptions?.[priceIndex] ?? item.priceOptions?.[0]
  const hasPrice = Boolean(size || priceOption || item.price !== undefined)
  const activePrice = size
    ? size.price[item.lineId ?? 'tradicionales']
    : (priceOption?.value ?? item.price ?? 0)

  const fullName = isPizza ? `Pizza ${item.name}` : title
  const detail = size
    ? `${size.name} · ${size.diameter} cm · ${size.portions} porciones`
    : priceOption && priceOption.label !== 'Precio único'
      ? [activeVariant, priceOption.label.toLowerCase()].filter(Boolean).join(' · ')
      : activeVariant

  function handleAdd() {
    if (!hasPrice) return
    const key = size
      ? `pizza-${item.id}|${size.id}`
      : isDrink
        ? `${item.id}|${activeVariant}|${priceOption?.label ?? ''}`
        : `${item.category}-${item.id}`

    onAdd({
      key,
      name: fullName,
      detail,
      unitPrice: activePrice,
    })
  }

  const directMessage = hasPrice
    ? [
        'Hola All Natural, quiero pedir:',
        `• 1 × ${fullName}${detail ? ` (${detail.replaceAll(' · ', ' / ')})` : ''}`,
        ...(isPizza && size && size.id !== 'personal'
          ? ['¿Se puede preparar mitad y mitad?']
          : []),
        `Total aprox.: ${formatCOP(activePrice)}`,
        '¿Me confirman disponibilidad, domicilio y medio de pago?',
      ].join('\n')
    : [
        'Hola All Natural, quiero preguntar por:',
        `• ${fullName}${item.variants?.length ? ` (${item.variants.join(' / ')})` : ''}`,
        '¿Está disponible y cuál es el precio?',
      ].join('\n')

  const inputClass =
    'mt-1.5 w-full rounded-xl border-2 border-ink/15 bg-cream/70 px-3.5 py-2.5 text-sm font-bold text-ink focus:border-green focus:outline-none focus:ring-2 focus:ring-green/25'

  return (
    <article
      className={`flex h-full flex-col rounded-[1.75rem] border-2 border-t-[6px] border-ink/10 bg-paper p-5 text-ink transition-shadow hover:shadow-[0_22px_44px_-32px_rgba(35,19,15,0.55)] sm:p-6 ${accentByCategory[item.category]}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`text-[0.72rem] font-extrabold ${labelToneByCategory[item.category]}`}>
          {item.categoryLabel}
        </span>
        {item.badge && (
          <span className="rounded-full bg-mustard px-2.5 py-1 text-[0.65rem] font-extrabold text-espresso">
            {item.badge}
          </span>
        )}
      </div>

      <h3 className="mt-2.5 font-display text-[1.85rem] font-extrabold leading-[0.95] tracking-[-0.035em] text-ink">
        {title}
      </h3>
      {item.description && (
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.description}</p>
      )}

      <div className="mt-5 flex flex-1 flex-col justify-end">
        {isPizza && size && (
          <div>
            <div className="grid grid-cols-3 gap-1 rounded-full bg-cream p-1" role="group" aria-label={`Tamaño de ${fullName}`}>
              {pizzaSizes.map((option) => {
                const selected = option.id === size.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSizeId(option.id)}
                    className={`rounded-full px-2 py-2 text-xs font-extrabold transition-colors ${
                      selected ? 'bg-espresso text-cream' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {option.name}
                  </button>
                )
              })}
            </div>
            <div className="mt-3.5 flex items-end justify-between gap-3">
              <p className="font-display text-3xl font-extrabold tracking-[-0.045em] text-ink">
                {formatCOP(activePrice)}
              </p>
              <p className="pb-1 text-right text-xs font-bold leading-snug text-ink-soft">
                {size.diameter} cm · {size.portions} porciones
              </p>
            </div>
            {size.id !== 'personal' && (
              <p className="mt-2 text-xs leading-snug text-ink-soft">
                ¿Mitad y mitad? Puedes combinar 2 sabores; escríbelo en la nota del pedido.
              </p>
            )}
          </div>
        )}

        {isDrink && hasPrice && priceOption && (
          <div className="space-y-3">
            {item.variants && item.variants.length > 0 && (
              <div>
                <label htmlFor={`variant-${item.id}`} className="block text-[0.7rem] font-extrabold text-ink-soft">
                  {item.variantLabel ?? 'Opción'}
                </label>
                <select
                  id={`variant-${item.id}`}
                  value={activeVariant}
                  onChange={(event) => setVariant(event.target.value)}
                  className={inputClass}
                >
                  {item.variants.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {item.priceOptions && item.priceOptions.length > 1 && (
              <div>
                <label htmlFor={`price-${item.id}`} className="block text-[0.7rem] font-extrabold text-ink-soft">
                  Preparación
                </label>
                <select
                  id={`price-${item.id}`}
                  value={priceIndex}
                  onChange={(event) => setPriceIndex(Number(event.target.value))}
                  className={inputClass}
                >
                  {item.priceOptions.map((option, index) => (
                    <option key={option.label} value={index}>
                      {option.label} · {formatCOP(option.value)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex items-end justify-between gap-3 pt-1">
              <span className="pb-1 text-xs font-extrabold text-ink-soft">Precio</span>
              <p className="font-display text-3xl font-extrabold tracking-[-0.045em] text-ink">
                {formatCOP(activePrice)}
              </p>
            </div>
          </div>
        )}

        {!isPizza && !hasPrice && (
          <div className="space-y-3">
            {item.variants && item.variants.length > 0 && (
              <p className="text-sm leading-relaxed text-ink-soft">{item.variants.join(' · ')}</p>
            )}
            <p className="inline-flex rounded-full bg-mustard/40 px-3 py-1.5 text-xs font-extrabold text-ink">
              {item.priceNote ?? 'Precio por confirmar'}
            </p>
          </div>
        )}

        {!isPizza && !isDrink && item.price !== undefined && (
          <div className="flex items-end justify-between gap-3">
            <span className="pb-1 text-xs font-extrabold text-ink-soft">Precio</span>
            <p className="font-display text-3xl font-extrabold tracking-[-0.045em] text-ink">
              {formatCOP(item.price)}
            </p>
          </div>
        )}

        <div className="mt-5 flex items-stretch gap-2">
          {hasPrice ? (
            <>
              <button
                type="button"
                onClick={handleAdd}
                aria-label={`Agregar ${fullName} al pedido`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-red-deep px-4 py-3 text-sm font-extrabold text-cream transition-colors hover:bg-red-dark"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Agregar
              </button>
              <a
                href={buildWhatsAppUrl(directMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pedir ${fullName} directo por WhatsApp`}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink/15 text-ink transition-colors hover:border-green hover:text-green"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
            </>
          ) : (
            <a
              href={buildWhatsAppUrl(directMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-green-deep px-4 py-3 text-sm font-extrabold text-cream transition-colors hover:bg-green-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Preguntar por WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
