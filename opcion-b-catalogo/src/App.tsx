import { useCallback, useEffect, useRef, useState } from 'react'
import { Catalog } from './components/Catalog'
import { Featured } from './components/Featured'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MobileBar } from './components/MobileBar'
import { OrderTray } from './components/OrderTray'
import { TrustStrip } from './components/TrustStrip'
import { Visit } from './components/Visit'
import { useOrder, type OrderLine } from './hooks/useOrder'

export default function App() {
  const order = useOrder()
  const [trayOpen, setTrayOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const openTray = useCallback(() => setTrayOpen(true), [])
  const closeTray = useCallback(() => setTrayOpen(false), [])

  function handleAdd(line: Omit<OrderLine, 'qty'>) {
    order.addLine(line)
    setToast(`Agregado: ${line.name}`)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2600)
  }

  return (
    <div className="min-h-dvh bg-espresso">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mustard focus:px-5 focus:py-3 focus:text-sm focus:font-extrabold focus:text-espresso"
      >
        Saltar al contenido
      </a>

      <Header count={order.count} onOpenTray={openTray} />

      <div className="pb-24 md:pb-0">
        <main id="contenido">
          <Hero />
          <TrustStrip />
          <Featured onAdd={handleAdd} />
          <Catalog onAdd={handleAdd} />
          <Visit />
        </main>
        <Footer />
      </div>

      <MobileBar count={order.count} subtotal={order.subtotal} onOpenTray={openTray} />

      <OrderTray
        open={trayOpen}
        onClose={closeTray}
        lines={order.lines}
        count={order.count}
        subtotal={order.subtotal}
        onUpdateQty={order.updateQty}
        onRemove={order.removeLine}
        onClear={order.clearOrder}
      />

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full border border-mustard/40 bg-espresso px-5 py-3 text-sm font-bold text-cream shadow-xl transition-[opacity,transform] duration-200 md:bottom-6 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        {toast}
      </div>
    </div>
  )
}
