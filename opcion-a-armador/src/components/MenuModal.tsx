import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface MenuPage {
  src: string
  width: number
  height: number
  title: string
  alt: string
}

interface MenuModalProps {
  pages: readonly MenuPage[]
  index: number | null
  onChange: (index: number) => void
  onClose: () => void
}

export function MenuModal({ pages, index, onChange, onClose }: MenuModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const isOpen = index !== null

  useEffect(() => {
    if (!isOpen || index === null) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onChange((index - 1 + pages.length) % pages.length)
      } else if (event.key === 'ArrowRight') {
        onChange((index + 1) % pages.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [index, isOpen, onChange, onClose, pages.length])

  if (index === null) return null
  const page = pages[index]

  return (
    <div
      className="fixed inset-0 z-50 flex animate-soft-in items-center justify-center bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Carta original de All Natural"
        className="flex max-h-[94vh] w-full max-w-3xl animate-sheet-up flex-col overflow-hidden rounded-[1.75rem] bg-paper shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-6">
          <div>
            <p className="script-accent text-2xl leading-none text-tomato">Carta original</p>
            <p className="mt-1 text-sm font-bold text-ink">
              {page.title} <span className="font-medium text-ink-soft">· {index + 1} de {pages.length}</span>
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar carta original"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink transition-colors hover:border-tomato hover:text-tomato"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-cream/70 p-4 sm:p-6">
          <img
            key={page.src}
            src={page.src}
            alt={page.alt}
            width={page.width}
            height={page.height}
            className="mx-auto max-h-[66vh] w-auto rounded-xl border border-ink/10 bg-paper shadow-md"
          />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-paper px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => onChange((index - 1 + pages.length) % pages.length)}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-basil hover:text-basil"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Anterior
          </button>

          <div className="flex items-center gap-2" aria-label="Páginas de la carta">
            {pages.map((item, itemIndex) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Ver página ${itemIndex + 1}: ${item.title}`}
                aria-current={itemIndex === index ? 'page' : undefined}
                onClick={() => onChange(itemIndex)}
                className={`h-2.5 rounded-full transition-[width,background-color] ${
                  itemIndex === index ? 'w-7 bg-tomato' : 'w-2.5 bg-ink/20 hover:bg-ink/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onChange((index + 1) % pages.length)}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-basil hover:text-basil"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
