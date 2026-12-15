import { useEffect, useState } from 'react'

export interface OrderLine {
  key: string
  name: string
  detail: string
  unitPrice: number
  qty: number
}

const STORAGE_KEY = 'allnatural-order-v2'

function loadLines(): OrderLine[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is OrderLine =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as OrderLine).key === 'string' &&
        typeof (item as OrderLine).name === 'string' &&
        typeof (item as OrderLine).detail === 'string' &&
        typeof (item as OrderLine).unitPrice === 'number' &&
        typeof (item as OrderLine).qty === 'number' &&
        (item as OrderLine).qty > 0,
    )
  } catch {
    return []
  }
}

export function useOrder() {
  const [lines, setLines] = useState<OrderLine[]>(loadLines)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // El pedido sigue funcionando en memoria si el navegador bloquea el almacenamiento.
    }
  }, [lines])

  function addLine(line: Omit<OrderLine, 'qty'>, qty = 1) {
    setLines((previous) => {
      const existing = previous.find((item) => item.key === line.key)
      if (existing) {
        return previous.map((item) =>
          item.key === line.key ? { ...item, qty: Math.min(30, item.qty + qty) } : item,
        )
      }
      return [...previous, { ...line, qty }]
    })
  }

  function updateQty(key: string, delta: number) {
    setLines((previous) =>
      previous
        .map((item) => (item.key === key ? { ...item, qty: Math.min(30, item.qty + delta) } : item))
        .filter((item) => item.qty > 0),
    )
  }

  function removeLine(key: string) {
    setLines((previous) => previous.filter((item) => item.key !== key))
  }

  function clearOrder() {
    setLines([])
  }

  const count = lines.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = lines.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)

  return { lines, count, subtotal, addLine, updateQty, removeLine, clearOrder }
}
