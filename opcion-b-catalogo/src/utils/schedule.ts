import { business } from '../data/business'

export interface OpenStatus {
  isOpen: boolean
  label: string
  detail: string
}

function getBogotaClock(now: Date): { day: number; hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Bogota',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  }

  return {
    day: dayMap[get('weekday')] ?? now.getDay(),
    hour: Number(get('hour')) % 24,
    minute: Number(get('minute')),
  }
}

export function getOpenStatus(now = new Date()): OpenStatus {
  const clock = getBogotaClock(now)
  const { day, hour, minute } = clock
  const today = business.hours.find((range) => (range.days as readonly number[]).includes(day))
  const minutes = hour * 60 + minute

  if (today && minutes >= today.open * 60 && minutes < today.close * 60) {
    return {
      isOpen: true,
      label: 'Abierto ahora',
      detail: `Hoy atendemos hasta las ${today.shortClose}`,
    }
  }

  if (minutes < 16 * 60) {
    return {
      isOpen: false,
      label: 'Cerrado ahora',
      detail: 'Hoy abrimos a las 4:00 p.m.',
    }
  }

  return {
    isOpen: false,
    label: 'Cerrado ahora',
    detail: 'Mañana abrimos a las 4:00 p.m.',
  }
}
