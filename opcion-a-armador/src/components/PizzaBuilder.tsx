import { useMemo, useState } from 'react'
import { Check, Minus, Plus, Trash2 } from 'lucide-react'
import {
  borderOptions,
  builderDrinks,
  formatCOP,
  pizzaLines,
  pizzaSizes,
  type PizzaLineId,
  type SizeId,
} from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

type FlavorMode = 'one' | 'half'

interface AddedDrink {
  key: string
  name: string
  variant: string
  priceLabel: string
  price: number
  qty: number
}

const initialLine = pizzaLines[0]

function StepLegend({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <legend className="flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-cream" aria-hidden="true">
        {number}
      </span>
      <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{children}</span>
    </legend>
  )
}

export function PizzaBuilder() {
  const [lineId, setLineId] = useState<PizzaLineId>('tradicionales')
  const [sizeId, setSizeId] = useState<SizeId>('mediana')
  const [mode, setMode] = useState<FlavorMode>('one')
  const [flavorA, setFlavorA] = useState(initialLine.flavors[2].id)
  const [flavorB, setFlavorB] = useState(initialLine.flavors[1].id)
  const [borderId, setBorderId] = useState('sin-borde')
  const [quantity, setQuantity] = useState(1)

  const [drinkId, setDrinkId] = useState(builderDrinks[0].id)
  const [drinkVariant, setDrinkVariant] = useState(builderDrinks[0].variants[0])
  const [drinkPriceIndex, setDrinkPriceIndex] = useState(0)
  const [drinkQty, setDrinkQty] = useState(1)
  const [addedDrinks, setAddedDrinks] = useState<AddedDrink[]>([])
  const [liveMessage, setLiveMessage] = useState('')

  const line = pizzaLines.find((item) => item.id === lineId) ?? pizzaLines[0]
  const size = pizzaSizes.find((item) => item.id === sizeId) ?? pizzaSizes[1]
  const canHalf = sizeId !== 'personal'
  const halfActive = canHalf && mode === 'half'

  const flavorAObj = line.flavors.find((flavor) => flavor.id === flavorA) ?? line.flavors[0]
  const flavorBObj = line.flavors.find((flavor) => flavor.id === flavorB) ?? line.flavors[1] ?? line.flavors[0]
  const border = borderOptions.find((option) => option.id === borderId) ?? borderOptions[0]
  const hasBorder = border.id !== 'sin-borde'

  const currentDrink = builderDrinks.find((drink) => drink.id === drinkId) ?? builderDrinks[0]
  const currentVariant = currentDrink.variants.includes(drinkVariant)
    ? drinkVariant
    : currentDrink.variants[0]
  const currentPriceOption =
    currentDrink.priceOptions[drinkPriceIndex] ?? currentDrink.priceOptions[0]

  const pizzaUnitPrice = size.price[line.id]
  const drinksTotal = addedDrinks.reduce((sum, drink) => sum + drink.price * drink.qty, 0)
  const total = pizzaUnitPrice * quantity + drinksTotal

  const lineDisplay = line.id === 'tradicionales' ? 'Tradicional' : 'De la Casa'
  const flavorSummary = halfActive
    ? `Mitad ${flavorAObj.name} / Mitad ${flavorBObj.name}`
    : flavorAObj.name

  const orderMessage = useMemo(() => {
    const rows: string[] = [
      'Hola All Natural, quiero hacer un pedido:',
      '',
      `• ${quantity} × Pizza ${lineDisplay} ${size.name} (${size.diameter} cm, ${size.portions} porciones)`,
      `  ${flavorSummary}`,
    ]

    if (hasBorder) {
      rows.push(`  Borde relleno: ${border.name} (recargo por confirmar)`)
    }

    if (addedDrinks.length > 0) {
      rows.push('', 'Bebidas:')
      addedDrinks.forEach((drink) => {
        const detail =
          drink.priceLabel && drink.priceLabel !== 'Precio único'
            ? ` (${drink.priceLabel.toLowerCase()})`
            : ''
        rows.push(`• ${drink.qty} × ${drink.name} ${drink.variant}${detail}`)
      })
    }

    rows.push(
      '',
      `Total aprox. de productos: ${formatCOP(total)}`,
      'El domicilio y los recargos por confirmar se acuerdan aparte.',
      '',
      '¿Me confirman disponibilidad, domicilio y medio de pago?',
    )

    return rows.join('\n')
  }, [addedDrinks, border.name, flavorSummary, hasBorder, lineDisplay, quantity, size.name, size.diameter, size.portions, total])

  function handleLineChange(nextId: PizzaLineId) {
    const nextLine = pizzaLines.find((item) => item.id === nextId)
    if (!nextLine) return
    setLineId(nextId)
    setFlavorA(nextLine.flavors[2]?.id ?? nextLine.flavors[0].id)
    setFlavorB(nextLine.flavors[1]?.id ?? nextLine.flavors[0].id)
  }

  function handleSizeChange(nextId: SizeId) {
    setSizeId(nextId)
    if (nextId === 'personal') setMode('one')
  }

  function handleModeChange(nextMode: FlavorMode) {
    setMode(nextMode)
    if (nextMode === 'half' && flavorA === flavorB) {
      const alternative = line.flavors.find((flavor) => flavor.id !== flavorA)
      if (alternative) setFlavorB(alternative.id)
    }
  }

  function handleFlavorAChange(nextId: string) {
    setFlavorA(nextId)
    if (halfActive && nextId === flavorB) {
      const alternative = line.flavors.find((flavor) => flavor.id !== nextId)
      if (alternative) setFlavorB(alternative.id)
    }
  }

  function handleFlavorBChange(nextId: string) {
    setFlavorB(nextId)
    if (halfActive && nextId === flavorA) {
      const alternative = line.flavors.find((flavor) => flavor.id !== nextId)
      if (alternative) setFlavorA(alternative.id)
    }
  }

  function handleDrinkTypeChange(nextId: string) {
    const nextDrink = builderDrinks.find((drink) => drink.id === nextId)
    if (!nextDrink) return
    setDrinkId(nextId)
    setDrinkVariant(nextDrink.variants[0])
    setDrinkPriceIndex(0)
  }

  function addDrink() {
    const option = currentPriceOption
    const key = `${currentDrink.id}|${currentVariant}|${option.label}`
    const detail =
      option.label !== 'Precio único' ? ` (${option.label.toLowerCase()})` : ''

    setAddedDrinks((previous) => {
      const existing = previous.find((drink) => drink.key === key)
      if (existing) {
        return previous.map((drink) =>
          drink.key === key ? { ...drink, qty: drink.qty + drinkQty } : drink,
        )
      }
      return [
        ...previous,
        {
          key,
          name: currentDrink.name,
          variant: currentVariant,
          priceLabel: option.label,
          price: option.value,
          qty: drinkQty,
        },
      ]
    })
    setLiveMessage(`${drinkQty} ${currentDrink.name} ${currentVariant}${detail} agregado al pedido.`)
    setDrinkQty(1)
  }

  function updateDrinkQty(key: string, delta: number) {
    setAddedDrinks((previous) =>
      previous
        .map((drink) => (drink.key === key ? { ...drink, qty: drink.qty + delta } : drink))
        .filter((drink) => drink.qty > 0),
    )
  }

  function removeDrink(key: string) {
    setAddedDrinks((previous) => previous.filter((drink) => drink.key !== key))
  }

  return (
    <section id="armar" className="border-y border-ink/10 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[700px]">
          <p className="script-accent text-3xl text-tomato">A tu gusto</p>
          <h2 className="mt-2 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-ink sm:text-6xl">
            Arma tu pizza paso a paso.
          </h2>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            Elige la línea, el tamaño, los sabores y el borde. Si la quieres de 6 porciones o más,
            puedes pedirla mitad y mitad; y si te antojas, súmale bebidas. Al final te llevamos a
            WhatsApp con el pedido listo.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start">
          <div className="rounded-[2rem] border border-ink/10 bg-cream/65 p-5 sm:p-8">
            <fieldset>
              <StepLegend number={1}>Elige tu línea</StepLegend>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {pizzaLines.map((option) => {
                  const selected = option.id === lineId
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleLineChange(option.id)}
                      className={`relative rounded-2xl border-2 p-5 text-left transition-colors ${
                        selected
                          ? 'border-tomato bg-paper shadow-[0_14px_30px_-22px_rgba(39,22,17,0.5)]'
                          : 'border-ink/10 bg-paper/55 hover:border-ink/25'
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span>
                          <span className="script-accent block text-2xl text-basil">{option.script}</span>
                          <span className="mt-1 block font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                            {option.name}
                          </span>
                        </span>
                        {selected && (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tomato text-paper" aria-hidden="true">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{option.blurb}</span>
                      <span className="mt-3 block text-xs font-extrabold text-tomato">
                        Desde {formatCOP(option.fromPrice)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="mt-9 border-t border-ink/10 pt-8">
              <StepLegend number={2}>Elige el tamaño</StepLegend>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {pizzaSizes.map((option) => {
                  const selected = option.id === sizeId
                  const circleSize = 38 + (option.diameter - 22) * 2.2
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSizeChange(option.id)}
                      className={`rounded-2xl border-2 p-4 text-left transition-colors ${
                        selected
                          ? 'border-basil bg-paper shadow-[0_14px_30px_-22px_rgba(39,22,17,0.5)]'
                          : 'border-ink/10 bg-paper/55 hover:border-ink/25'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                          {option.name}
                        </span>
                        <span
                          className={`flex shrink-0 items-center justify-center rounded-full border-2 border-dashed text-[0.65rem] font-extrabold ${
                            selected ? 'border-tomato bg-tomato/10 text-tomato' : 'border-basil/50 text-basil'
                          }`}
                          style={{ width: circleSize, height: circleSize }}
                          aria-hidden="true"
                        >
                          {option.diameter}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs font-bold text-ink-soft">
                        {option.diameter} cm · {option.portions} porciones
                      </span>
                      <span className="mt-3 block font-display text-2xl font-semibold text-tomato">
                        {formatCOP(option.price[line.id])}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-ink-soft">{option.blurb}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="mt-9 border-t border-ink/10 pt-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <StepLegend number={3}>
                  {halfActive ? 'Elige las dos mitades' : 'Elige el sabor'}
                </StepLegend>
                {canHalf && (
                  <div className="inline-flex w-fit rounded-full border border-ink/10 bg-paper p-1" role="group" aria-label="Cantidad de sabores">
                    <button
                      type="button"
                      aria-pressed={mode === 'one'}
                      onClick={() => handleModeChange('one')}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                        mode === 'one' ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      Un sabor
                    </button>
                    <button
                      type="button"
                      aria-pressed={mode === 'half'}
                      onClick={() => handleModeChange('half')}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                        mode === 'half' ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      Mitad y mitad
                    </button>
                  </div>
                )}
              </div>

              {halfActive ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="flavor-half-a" className="text-xs font-extrabold text-ink-soft">
                      Primera mitad
                    </label>
                    <select
                      id="flavor-half-a"
                      value={flavorAObj.id}
                      onChange={(event) => handleFlavorAChange(event.target.value)}
                      className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 font-bold text-ink focus:border-basil"
                    >
                      {line.flavors.map((flavor) => (
                        <option key={flavor.id} value={flavor.id}>
                          {flavor.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="flavor-half-b" className="text-xs font-extrabold text-ink-soft">
                      Segunda mitad
                    </label>
                    <select
                      id="flavor-half-b"
                      value={flavorBObj.id}
                      onChange={(event) => handleFlavorBChange(event.target.value)}
                      className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 font-bold text-ink focus:border-basil"
                    >
                      {line.flavors.map((flavor) => (
                        <option key={flavor.id} value={flavor.id}>
                          {flavor.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-2xl border border-ink/10 bg-paper p-4 sm:col-span-2">
                    <p className="text-sm leading-relaxed text-ink-soft">
                      <strong className="text-ink">{flavorAObj.name}:</strong> {flavorAObj.ingredients}
                    </p>
                    <p className="mt-2 border-t border-ink/10 pt-2 text-sm leading-relaxed text-ink-soft">
                      <strong className="text-ink">{flavorBObj.name}:</strong> {flavorBObj.ingredients}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {line.flavors.map((flavor) => {
                      const selected = flavor.id === flavorAObj.id
                      return (
                        <button
                          key={flavor.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleFlavorAChange(flavor.id)}
                          className={`rounded-full border-2 px-4 py-2.5 text-left text-sm font-extrabold transition-colors ${
                            selected
                              ? 'border-basil bg-basil text-paper'
                              : 'border-ink/15 bg-paper text-ink hover:border-basil/50'
                          }`}
                        >
                          {flavor.name}
                        </button>
                      )
                    })}
                  </div>
                  <div className="mt-4 rounded-2xl border border-ink/10 bg-paper p-4" aria-live="polite">
                    <p className="text-sm leading-relaxed text-ink-soft">
                      <strong className="text-ink">{flavorAObj.name}:</strong> {flavorAObj.ingredients}
                    </p>
                  </div>
                </>
              )}
            </fieldset>

            <fieldset className="mt-9 border-t border-ink/10 pt-8">
              <StepLegend number={4}>¿Borde relleno?</StepLegend>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {borderOptions.map((option) => {
                  const selected = option.id === borderId
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setBorderId(option.id)}
                      className={`rounded-full border-2 px-4 py-2.5 text-sm font-extrabold transition-colors ${
                        selected
                          ? 'border-tomato bg-tomato text-paper'
                          : 'border-ink/15 bg-paper text-ink hover:border-tomato/50'
                      }`}
                    >
                      {option.name}
                    </button>
                  )
                })}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                Los bordes rellenos tienen un recargo que se confirma por WhatsApp según el tamaño.
              </p>
            </fieldset>

            <fieldset className="mt-9 border-t border-ink/10 pt-8">
              <StepLegend number={5}>¿Algo para tomar?</StepLegend>
              <p className="mt-2 text-sm text-ink-soft">Opcional. Puedes agregar varias bebidas a tu pedido.</p>

              <div className="mt-4 rounded-2xl border border-ink/10 bg-paper p-4 sm:p-5">
                <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <label htmlFor="drink-type" className="text-xs font-extrabold text-ink-soft">
                      Bebida
                    </label>
                    <select
                      id="drink-type"
                      value={currentDrink.id}
                      onChange={(event) => handleDrinkTypeChange(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border-2 border-ink/15 bg-cream/70 px-3 py-2.5 text-sm font-bold text-ink focus:border-basil"
                    >
                      {builderDrinks.map((drink) => (
                        <option key={drink.id} value={drink.id}>
                          {drink.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="lg:col-span-3">
                    <label htmlFor="drink-variant" className="text-xs font-extrabold text-ink-soft">
                      {currentDrink.variantLabel}
                    </label>
                    <select
                      id="drink-variant"
                      value={currentVariant}
                      onChange={(event) => setDrinkVariant(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border-2 border-ink/15 bg-cream/70 px-3 py-2.5 text-sm font-bold text-ink focus:border-basil"
                    >
                      {currentDrink.variants.map((variant) => (
                        <option key={variant} value={variant}>
                          {variant}
                        </option>
                      ))}
                    </select>
                  </div>

                  {currentDrink.priceOptions.length > 1 && (
                    <div className="lg:col-span-2">
                      <label htmlFor="drink-price" className="text-xs font-extrabold text-ink-soft">
                        Preparación
                      </label>
                      <select
                        id="drink-price"
                        value={drinkPriceIndex}
                        onChange={(event) => setDrinkPriceIndex(Number(event.target.value))}
                        className="mt-1.5 w-full rounded-xl border-2 border-ink/15 bg-cream/70 px-3 py-2.5 text-sm font-bold text-ink focus:border-basil"
                      >
                        {currentDrink.priceOptions.map((option, index) => (
                          <option key={option.label} value={index}>
                            {option.label} · {formatCOP(option.value)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className={currentDrink.priceOptions.length > 1 ? 'lg:col-span-4' : 'lg:col-span-6'}>
                    <span className="text-xs font-extrabold text-ink-soft">
                      {formatCOP(currentPriceOption.value)} c/u
                    </span>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex shrink-0 items-center rounded-full border border-ink/15 bg-cream/70">
                        <button
                          type="button"
                          aria-label="Quitar una bebida"
                          onClick={() => setDrinkQty((value) => Math.max(1, value - 1))}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:text-tomato"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold" aria-live="polite">
                          {drinkQty}
                        </span>
                        <button
                          type="button"
                          aria-label="Agregar una bebida"
                          onClick={() => setDrinkQty((value) => Math.min(20, value + 1))}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:text-tomato"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={addDrink}
                        className="h-10 flex-1 rounded-full bg-basil px-4 text-sm font-extrabold text-paper transition-colors hover:bg-basil-dark"
                      >
                        Agregar bebida
                      </button>
                    </div>
                  </div>
                </div>

                {addedDrinks.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-dashed border-ink/15 pt-4">
                    {addedDrinks.map((drink) => {
                      const detail =
                        drink.priceLabel !== 'Precio único'
                          ? ` (${drink.priceLabel.toLowerCase()})`
                          : ''
                      return (
                        <li
                          key={drink.key}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream/70 px-3 py-2.5"
                        >
                          <span className="min-w-0 text-sm font-bold text-ink">
                            {drink.name} {drink.variant}
                            <span className="font-medium text-ink-soft">{detail}</span>
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-tomato">
                              {formatCOP(drink.price * drink.qty)}
                            </span>
                            <div className="flex items-center rounded-full border border-ink/15 bg-paper">
                              <button
                                type="button"
                                aria-label={`Quitar una unidad de ${drink.name} ${drink.variant}`}
                                onClick={() => updateDrinkQty(drink.key, -1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:text-tomato"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-5 text-center text-xs font-extrabold">{drink.qty}</span>
                              <button
                                type="button"
                                aria-label={`Agregar una unidad de ${drink.name} ${drink.variant}`}
                                onClick={() => updateDrinkQty(drink.key, 1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:text-tomato"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Quitar ${drink.name} ${drink.variant} del pedido`}
                              onClick={() => removeDrink(drink.key)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-tomato/10 hover:text-tomato"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                )}
                <p className="sr-only" aria-live="polite">{liveMessage}</p>
              </div>
            </fieldset>
          </div>

          <aside className="lg:sticky lg:top-24" aria-label="Resumen de tu pedido">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-cream shadow-[0_30px_60px_-30px_rgba(39,22,17,0.75)] sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-tomato/30 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <p className="script-accent text-[2.6rem] leading-none text-gold">Tu pedido</p>
                <p className="mt-2 text-sm text-cream/65">Así va tu pizza. Puedes ajustar la cantidad aquí.</p>

                <div className="mt-6 space-y-4 border-t border-dashed border-cream/20 pt-5">
                  <div>
                    <p className="text-xs font-extrabold text-cream/55">Pizza</p>
                    <p className="mt-1 font-display text-2xl font-semibold leading-tight text-cream">
                      {lineDisplay} · {size.name}
                    </p>
                    <p className="mt-1 text-sm text-cream/75">{flavorSummary}</p>
                    <p className="mt-0.5 text-xs text-cream/55">
                      {size.diameter} cm · {size.portions} porciones
                    </p>
                  </div>

                  {hasBorder && (
                    <div>
                      <p className="text-xs font-extrabold text-cream/55">Borde relleno</p>
                      <p className="mt-1 text-sm font-bold text-cream">{border.name}</p>
                      <p className="text-xs text-cream/55">Recargo por confirmar por WhatsApp.</p>
                    </div>
                  )}

                  {addedDrinks.length > 0 && (
                    <div>
                      <p className="text-xs font-extrabold text-cream/55">Bebidas</p>
                      <ul className="mt-1.5 space-y-1.5 text-sm text-cream/80">
                        {addedDrinks.map((drink) => {
                          const detail =
                            drink.priceLabel !== 'Precio único'
                              ? ` (${drink.priceLabel.toLowerCase()})`
                              : ''
                          return (
                            <li key={drink.key} className="flex justify-between gap-3">
                              <span>
                                {drink.qty} × {drink.name} {drink.variant}
                                <span className="text-cream/65">{detail}</span>
                              </span>
                              <span className="shrink-0 font-bold text-cream">
                                {formatCOP(drink.price * drink.qty)}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-cream/10 px-4 py-3">
                    <span className="text-sm font-bold text-cream/80">Cantidad de pizzas</span>
                    <div className="flex items-center gap-1 rounded-full border border-cream/20 bg-ink/40">
                      <button
                        type="button"
                        aria-label="Quitar una pizza del pedido"
                        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:text-gold"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center text-sm font-extrabold" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Agregar una pizza al pedido"
                        onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:text-gold"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-dashed border-cream/20 pt-5">
                  <p className="text-xs font-extrabold text-cream/55">Total aproximado de productos</p>
                  <p className="mt-1 font-display text-5xl font-semibold tracking-[-0.03em] text-gold" aria-live="polite">
                    {formatCOP(total)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-cream/55">
                    No incluye domicilio ni recargos por confirmar. El pedido se confirma por WhatsApp.
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-tomato px-5 py-4 text-sm font-extrabold text-paper transition-colors hover:bg-tomato-dark"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Pedir esta pizza por WhatsApp
                </a>

                <a
                  href="#visitanos"
                  className="mt-3 block text-center text-xs font-bold text-cream/65 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-gold"
                >
                  ¿Prefieres reservar mesa? Escríbenos aquí
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
