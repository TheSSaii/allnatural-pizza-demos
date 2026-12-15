import { Bike, CalendarCheck, Clock3, Wallet } from 'lucide-react'

const items = [
  {
    icon: Clock3,
    tone: 'bg-mustard text-espresso',
    title: 'Horario',
    lines: ['Lun–Jue: 4:00 p.m. – 10:00 p.m.', 'Vie–Dom: 4:00 p.m. – 12:00 a.m.'],
  },
  {
    icon: Bike,
    tone: 'bg-red-deep text-cream',
    title: 'Domicilio por WhatsApp',
    lines: ['Pide desde la carta y confirma', 'cobertura, costo y tiempo.'],
  },
  {
    icon: CalendarCheck,
    tone: 'bg-green-deep text-cream',
    title: 'Reservas para tu mesa',
    lines: ['Ven a comer en el local.', 'Agenda tu mesa por WhatsApp.'],
  },
  {
    icon: Wallet,
    tone: 'bg-espresso text-mustard',
    title: 'Todos los medios de pago',
    lines: ['Efectivo, Nequi, Daviplata,', 'transferencia y tarjetas.'],
  },
]

export function TrustStrip() {
  return (
    <section aria-label="Información útil de All Natural" className="theme-light bg-cream text-ink">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8 lg:py-10">
        {items.map((item) => (
          <div key={item.title} className="flex items-start gap-3.5">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ink">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft sm:text-sm">
                {item.lines[0]}
                <br />
                {item.lines[1]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
