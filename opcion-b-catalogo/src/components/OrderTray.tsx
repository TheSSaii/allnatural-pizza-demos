import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bike, Minus, Plus, ShoppingBag, Store, Trash2, X } from 'lucide-react'
import { formatCOP } from '../data/business'
import type { OrderLine } from '../hooks/useOrder'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

interface OrderTrayProps {
  open: boolean
  onClose: () => void
  lines: OrderLine[]
  count: number
  subtotal: number
  onUpdateQty: (key: string, delta: number) => void
  onRemove: (key: string) => void
  onClear: () => void
}

type OrderType = 'domicilio' | 'recoger'

interface FormErrors {
  name?: string
  address?: string
}

export function OrderTray({
  open,
  onClose,
  lines,
  count,
  subtotal,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderTrayProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [orderType, setOrderType] = useState<OrderType>('domicilio')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setStatus('')
    setErrors({})
    setConfirmClear(false)
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FormErrors = {}

    if (!name.trim()) nextErrors.name = 'Escribe el nombre para el pedido.'
    if (orderType === 'domicilio' && !address.trim()) {
      nextErrors.address = 'Escribe la dirección de entrega.'
    }

    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      setStatus('Revisa los campos marcados antes de continuar.')
      document.getElementById(`pedido-${firstError}`)?.focus()
      return
    }

    const rows: string[] = [
      'Hola All Natural, quiero hacer un pedido:',
      '',
      ...lines.map((line) => {
        const detail = line.detail ? ` (${line.detail.replaceAll(' · ', ' / ')})` : ''
        return `• ${line.qty} × ${line.name}${detail} — ${formatCOP(line.unitPrice * line.qty)}`
      }),
      '',
      `Subtotal aprox.: ${formatCOP(subtotal)}`,
      `Entrega: ${orderType === 'domicilio' ? 'Domicilio' : 'Recoger en el local'}`,
      `Nombre: ${name.trim()}`,
    ]

    if (orderType === 'domicilio') rows.push(`Dirección: ${address.trim()}`)
    if (note.trim()) rows.push(`Nota: ${note.trim()}`)

    rows.push(
      '',
      'El domicilio y los recargos por confirmar se acuerdan aparte.',
      '¿Me confirman disponibilidad y medio de pago?',
    )

    setStatus('Abrimos WhatsApp con tu pedido listo para enviar.')
    window.open(buildWhatsAppUrl(rows.join('\n')), '_blank', 'noopener,noreferrer')
  }

  function handleClear() {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    onClear()
    setConfirmClear(false)
  }

  const inputClass =
    'mt-2 w-full rounded-xl border-2 border-cream/15 bg-cream/10 px-4 py-3 text-sm text-cream placeholder:text-cream/65 focus:border-mustard focus:outline-none focus:ring-2 focus:ring-mustard/30'

  return (
    <div className="theme-dark fixed inset-0 z-50">
      <div
        className="absolute inset-0 animate-soft-in bg-espresso/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido"
        className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] w-full animate-sheet-up flex-col overflow-hidden rounded-t-[2rem] bg-espresso text-cream shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:max-w-md sm:rounded-none sm:border-l sm:border-cream/10"
      >
        <div className="flex items-center justify-between gap-4 border-b border-cream/10 px-5 py-4 sm:px-6">
          <div>
            <p className="script-accent text-3xl leading-none text-mustard">Tu pedido</p>
            <p className="mt-1 text-xs font-bold text-cream/65">
              {count === 0 ? 'Todavía está vacío' : `${count} ${count === 1 ? 'producto' : 'productos'} seleccionados`}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar tu pedido"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-mustard hover:text-mustard"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-mustard">
              <ShoppingBag className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.04em] text-cream">
              Tu pedido está vacío.
            </h2>
            <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-cream/65">
              Entra a la carta, elige tus pizzas o bebidas y agrégalas. Aquí armamos el mensaje para WhatsApp.
            </p>
            <a
              href="#carta"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-mustard px-6 py-3.5 text-sm font-extrabold text-espresso transition-colors hover:bg-cream"
            >
              Ir a la carta
            </a>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold tracking-[-0.03em] text-cream">Resumen</h2>
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-bold text-cream/65 underline decoration-cream/25 underline-offset-4 transition-colors hover:text-mustard"
              >
                {confirmClear ? '¿Seguro? Toca otra vez para vaciar' : 'Vaciar pedido'}
              </button>
            </div>

            <ul className="mt-3 divide-y divide-cream/10 border-y border-cream/10">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold leading-snug text-cream">{line.name}</p>
                    {line.detail && <p className="mt-1 text-xs leading-relaxed text-cream/65">{line.detail}</p>}
                    <p className="mt-1.5 text-sm font-bold text-mustard">
                      {formatCOP(line.unitPrice * line.qty)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <div className="flex items-center rounded-full border border-cream/20">
                      <button
                        type="button"
                        aria-label={`Quitar una unidad de ${line.name}`}
                        onClick={() => onUpdateQty(line.key, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-cream transition-colors hover:text-mustard"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center text-xs font-extrabold">{line.qty}</span>
                      <button
                        type="button"
                        aria-label={`Agregar una unidad de ${line.name}`}
                        onClick={() => onUpdateQty(line.key, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-cream transition-colors hover:text-mustard"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Quitar ${line.name} del pedido`}
                      onClick={() => onRemove(line.key)}
                      className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-cream/65 transition-colors hover:text-red"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4 border-b border-cream/10 py-4">
              <span className="text-sm font-bold text-cream/70">Subtotal de productos</span>
              <span className="font-display text-2xl font-extrabold tracking-[-0.04em] text-mustard">
                {formatCOP(subtotal)}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <fieldset>
                <legend className="text-xs font-extrabold text-cream/65">¿Cómo lo quieres?</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={orderType === 'domicilio'}
                    onClick={() => setOrderType('domicilio')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-extrabold transition-colors ${
                      orderType === 'domicilio'
                        ? 'border-mustard bg-mustard text-espresso'
                        : 'border-cream/15 text-cream hover:border-cream/35'
                    }`}
                  >
                    <Bike className="h-4 w-4" aria-hidden="true" />
                    Domicilio
                  </button>
                  <button
                    type="button"
                    aria-pressed={orderType === 'recoger'}
                    onClick={() => setOrderType('recoger')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-extrabold transition-colors ${
                      orderType === 'recoger'
                        ? 'border-mustard bg-mustard text-espresso'
                        : 'border-cream/15 text-cream hover:border-cream/35'
                    }`}
                  >
                    <Store className="h-4 w-4" aria-hidden="true" />
                    Recoger
                  </button>
                </div>
              </fieldset>

              <div>
                <label htmlFor="pedido-name" className="block text-xs font-extrabold text-cream/65">
                  Nombre
                </label>
                <input
                  id="pedido-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ej. Laura Pérez…"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'pedido-name-error' : undefined}
                  className={inputClass}
                />
                {errors.name && (
                  <p id="pedido-name-error" className="mt-1.5 text-xs font-bold text-mustard">
                    {errors.name}
                  </p>
                )}
              </div>

              {orderType === 'domicilio' && (
                <div>
                  <label htmlFor="pedido-address" className="block text-xs font-extrabold text-cream/65">
                    Dirección de entrega
                  </label>
                  <input
                    id="pedido-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder="Barrio, calle, número, referencias…"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'pedido-address-error' : 'pedido-address-help'}
                    className={inputClass}
                  />
                  {errors.address ? (
                    <p id="pedido-address-error" className="mt-1.5 text-xs font-bold text-mustard">
                      {errors.address}
                    </p>
                  ) : (
                    <p id="pedido-address-help" className="mt-1.5 text-xs leading-relaxed text-cream/65">
                      Confirma cobertura y costo del domicilio por WhatsApp.
                    </p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="pedido-note" className="block text-xs font-extrabold text-cream/65">
                  Nota <span className="font-medium text-cream/65">(opcional)</span>
                </label>
                <textarea
                  id="pedido-note"
                  name="note"
                  rows={3}
                  autoComplete="off"
                  placeholder="Mitad y mitad, sin cebolla, borde relleno, hora de entrega…"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-red-deep px-5 py-4 text-sm font-extrabold text-cream transition-colors hover:bg-red-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enviar pedido por WhatsApp
              </button>
              <p className="text-xs leading-relaxed text-cream/65" aria-live="polite">
                {status ||
                  'Se abre WhatsApp con el resumen listo. El pedido queda confirmado cuando All Natural te responda.'}
              </p>
            </form>
          </div>
        )}
      </aside>
    </div>
  )
}
