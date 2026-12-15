import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Clock3, MapPin, Wallet } from 'lucide-react'
import { business } from '../data/business'
import { getOpenStatus } from '../utils/schedule'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'

interface FormErrors {
  name?: string
  people?: string
  date?: string
  time?: string
}

function getTodayInBogota(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date())
}

function formatDateLabel(dateValue: string): string {
  const date = new Date(`${dateValue}T12:00:00`)
  if (Number.isNaN(date.getTime())) return dateValue
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatTimeLabel(timeValue: string): string {
  const [hours, minutes] = timeValue.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return timeValue
  const date = new Date(2000, 0, 1, hours, minutes)
  return new Intl.DateTimeFormat('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function Visit() {
  const status = getOpenStatus()
  const [name, setName] = useState('')
  const [people, setPeople] = useState('2')
  const [date, setDate] = useState(getTodayInBogota())
  const [time, setTime] = useState('19:00')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitMessage, setSubmitMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    const peopleNumber = Number(people)

    if (!name.trim()) nextErrors.name = 'Escribe el nombre de la reserva.'
    if (!Number.isFinite(peopleNumber) || peopleNumber < 1 || peopleNumber > 30) {
      nextErrors.people = 'Indica entre 1 y 30 personas.'
    }
    if (!date) nextErrors.date = 'Elige una fecha.'
    if (!time) nextErrors.time = 'Elige una hora.'

    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      setSubmitMessage('Revisa los campos marcados antes de continuar.')
      document.getElementById(`reserva-${firstError}`)?.focus()
      return
    }

    const rows = [
      'Hola All Natural, quiero reservar una mesa.',
      '',
      `• Nombre: ${name.trim()}`,
      `• Personas: ${peopleNumber}`,
      `• Fecha: ${formatDateLabel(date)}`,
      `• Hora: ${formatTimeLabel(time)}`,
    ]
    if (note.trim()) rows.push(`• Nota: ${note.trim()}`)
    rows.push('', '¿Me confirman disponibilidad?')

    setSubmitMessage('Abrimos WhatsApp con tu solicitud lista para enviar.')
    window.open(buildWhatsAppUrl(rows.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="visitanos" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          <div>
            <p className="script-accent text-3xl text-tomato">Visítanos</p>
            <h2 className="mt-2 max-w-[12ch] font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-ink sm:text-6xl">
              Nos vemos en la mesa.
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              Estamos en Copacabana. Ven a comer en el local, pasa a recoger tu pedido o pídelo a domicilio
              por WhatsApp; todo lo coordinamos por ahí.
            </p>

            <div className="mt-8 space-y-6">
              <div className="border-t border-ink/15 pt-5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink">
                  <MapPin className="h-4 w-4 text-tomato" aria-hidden="true" />
                  Dirección
                </h3>
                <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {business.address}
                </p>
                <p className="mt-1 text-sm text-ink-soft">Plus Code: {business.plusCode}</p>
                <a
                  href={business.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-cream transition-colors hover:bg-basil"
                >
                  Cómo llegar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-ink/15 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink">
                    <Clock3 className="h-4 w-4 text-tomato" aria-hidden="true" />
                    Horario
                  </h3>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-extrabold ${
                      status.isOpen ? 'bg-basil/10 text-basil' : 'bg-tomato/10 text-tomato'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${status.isOpen ? 'bg-basil' : 'bg-tomato'}`} aria-hidden="true" />
                    {status.label}
                  </span>
                </div>
                <dl className="mt-4 space-y-3">
                  {business.hours.map((range) => (
                    <div key={range.label} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-3 last:border-b-0 last:pb-0">
                      <dt className="text-sm font-bold text-ink">{range.label}</dt>
                      <dd className="text-sm font-semibold text-ink-soft">{range.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-ink/15 pt-5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink">
                  <Wallet className="h-4 w-4 text-tomato" aria-hidden="true" />
                  Pagos y domicilio
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{business.paymentNote}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{business.deliveryNote}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-3 text-sm font-extrabold text-paper transition-colors hover:bg-tomato-dark"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Escribir por WhatsApp
                  </a>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-tomato hover:text-tomato"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    {business.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-[0_28px_60px_-40px_rgba(39,22,17,0.5)] sm:p-8">
            <p className="script-accent text-3xl text-tomato">Reserva por WhatsApp</p>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Guárdanos tu mesa.
            </h3>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
              Completa los datos y abriremos WhatsApp con el mensaje listo. Solo tienes que enviarlo y
              confirmar disponibilidad.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label htmlFor="reserva-name" className="block text-sm font-extrabold text-ink">
                  Nombre de la reserva
                </label>
                <input
                  id="reserva-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ej. Laura Pérez…"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'reserva-name-error' : undefined}
                  className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/60 focus:border-basil focus:outline-none focus:ring-2 focus:ring-basil/25"
                />
                {errors.name && (
                  <p id="reserva-name-error" className="mt-1.5 text-xs font-bold text-tomato">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="reserva-people" className="block text-sm font-extrabold text-ink">
                    Personas
                  </label>
                  <input
                    id="reserva-people"
                    name="people"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={30}
                    autoComplete="off"
                    value={people}
                    onChange={(event) => setPeople(event.target.value)}
                    aria-invalid={Boolean(errors.people)}
                    aria-describedby={errors.people ? 'reserva-people-error' : undefined}
                    className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink focus:border-basil focus:outline-none focus:ring-2 focus:ring-basil/25"
                  />
                  {errors.people && (
                    <p id="reserva-people-error" className="mt-1.5 text-xs font-bold text-tomato">
                      {errors.people}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="reserva-date" className="block text-sm font-extrabold text-ink">
                    Fecha
                  </label>
                  <input
                    id="reserva-date"
                    name="date"
                    type="date"
                    min={getTodayInBogota()}
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'reserva-date-error' : undefined}
                    className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink focus:border-basil focus:outline-none focus:ring-2 focus:ring-basil/25"
                  />
                  {errors.date && (
                    <p id="reserva-date-error" className="mt-1.5 text-xs font-bold text-tomato">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="reserva-time" className="block text-sm font-extrabold text-ink">
                    Hora
                  </label>
                  <input
                    id="reserva-time"
                    name="time"
                    type="time"
                    min="16:00"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'reserva-time-error' : undefined}
                    className="mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink focus:border-basil focus:outline-none focus:ring-2 focus:ring-basil/25"
                  />
                  {errors.time && (
                    <p id="reserva-time-error" className="mt-1.5 text-xs font-bold text-tomato">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="reserva-note" className="block text-sm font-extrabold text-ink">
                  Nota <span className="font-medium text-ink-soft">(opcional)</span>
                </label>
                <textarea
                  id="reserva-note"
                  name="note"
                  rows={3}
                  autoComplete="off"
                  placeholder="Cumpleaños, silla para bebé, preferencia de mesa…"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className="mt-2 w-full resize-y rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/60 focus:border-basil focus:outline-none focus:ring-2 focus:ring-basil/25"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-basil px-6 py-4 text-sm font-extrabold text-paper transition-colors hover:bg-basil-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Solicitar reserva por WhatsApp
              </button>
              <p className="text-xs leading-relaxed text-ink-soft" aria-live="polite">
                {submitMessage || 'La reserva queda confirmada cuando All Natural te responda por WhatsApp.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
