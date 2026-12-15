import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Clock3, MapPin, Wallet } from 'lucide-react'
import { business } from '../data/business'
import { getOpenStatus } from '../utils/schedule'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './Icons'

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

  const inputClass =
    'mt-2 w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/60 focus:border-green focus:outline-none focus:ring-2 focus:ring-green/25'

  return (
    <section id="visitanos" className="theme-dark relative overflow-hidden bg-espresso py-20 text-cream sm:py-28">
      <div
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-green/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-red/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div>
          <p className="script-accent text-4xl text-mustard">Ven a la mesa</p>
          <h2 className="display-tight mt-2 max-w-[10ch] font-display text-5xl font-extrabold text-cream sm:text-7xl">
            La mesa está puesta.
          </h2>
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/70 sm:text-lg">
            Estamos en Copacabana. Ven a comer en el local, pasa a recoger tu pedido o pídelo a domicilio
            por WhatsApp. Todo lo coordinamos por ahí, sin vueltas.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-cream/10 bg-cream/5 p-5 sm:col-span-2">
              <h3 className="flex items-center gap-2 text-xs font-extrabold text-mustard">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Dirección
              </h3>
              <p className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-cream sm:text-3xl">
                {business.address}
              </p>
              <p className="mt-1.5 text-sm text-cream/55">Plus Code: {business.plusCode}</p>
              <a
                href={business.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-mustard px-5 py-3 text-sm font-extrabold text-espresso transition-colors hover:bg-cream"
              >
                Cómo llegar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl border border-cream/10 bg-cream/5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-xs font-extrabold text-mustard">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  Horario
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold ${
                    status.isOpen ? 'bg-green/25 text-cream' : 'bg-red/25 text-cream'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${status.isOpen ? 'bg-mustard' : 'bg-red'}`} aria-hidden="true" />
                  {status.label}
                </span>
              </div>
              <dl className="mt-4 space-y-3">
                {business.hours.map((range) => (
                  <div key={range.label} className="border-b border-cream/10 pb-3 last:border-b-0 last:pb-0">
                    <dt className="text-xs font-bold text-cream/55">{range.label}</dt>
                    <dd className="mt-0.5 text-sm font-extrabold text-cream">{range.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-cream/65">{status.detail}</p>
            </div>

            <div className="rounded-2xl border border-cream/10 bg-cream/5 p-5">
              <h3 className="flex items-center gap-2 text-xs font-extrabold text-mustard">
                <Wallet className="h-4 w-4" aria-hidden="true" />
                Pagos y domicilio
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">{business.paymentNote}</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{business.deliveryNote}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl('Hola All Natural, quiero hacer un pedido. ¿Me ayudan?')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red-deep px-5 py-3 text-sm font-extrabold text-cream transition-colors hover:bg-red-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream/20 px-5 py-2.5 text-sm font-extrabold text-cream transition-colors hover:border-mustard hover:text-mustard"
            >
              <InstagramIcon className="h-4 w-4" />
              {business.instagramHandle}
            </a>
          </div>
        </div>

        <div id="reserva" className="theme-light scroll-mt-24 rounded-[2rem] bg-cream p-6 text-ink shadow-[0_36px_70px_-40px_rgba(0,0,0,0.8)] sm:p-8">
          <p className="script-accent text-4xl text-red">Reserva por WhatsApp</p>
          <h3 className="display-tight mt-2 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Guárdanos tu mesa.
          </h3>
          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink-soft sm:text-base">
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
                className={inputClass}
              />
              {errors.name && (
                <p id="reserva-name-error" className="mt-1.5 text-xs font-bold text-red-deep">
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
                  className={inputClass}
                />
                {errors.people && (
                  <p id="reserva-people-error" className="mt-1.5 text-xs font-bold text-red-deep">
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
                  className={inputClass}
                />
                {errors.date && (
                  <p id="reserva-date-error" className="mt-1.5 text-xs font-bold text-red-deep">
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
                  className={inputClass}
                />
                {errors.time && (
                  <p id="reserva-time-error" className="mt-1.5 text-xs font-bold text-red-deep">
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
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-green-deep px-6 py-4 text-sm font-extrabold text-cream transition-colors hover:bg-green-dark"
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
    </section>
  )
}
