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
      className="fixed inset-0 z-50 flex animate-soft-in items-center justify-center bg-espresso/85 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Carta original de All Natural"
        className="flex max-h-[94vh] w-full max-w-3xl animate-sheet-up flex-col overflow-hidden rounded-[2rem] bg-paper text-ink shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="theme-dark flex items-center justify-between gap-4 bg-espresso px-5 py-4 text-cream sm:px-6">
          <div>
            <p className="script-accent text-2xl leading-none text-mustard">Carta original</p>
            <p className="mt-1 text-sm font-bold text-cream">
              {page.title} <span className="font-medium text-cream/55">· {index + 1} de {pages.length}</span>
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar carta original"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-mustard hover:text-mustard"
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
            className="mx-auto max-h-[65vh] w-auto rounded-xl border border-ink/10 bg-paper shadow-md"
          />
        </div>

        <div className="flex items-center justify-between gap-3 border-t-2 border-ink/10 bg-paper px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => onChange((index - 1 + pages.length) % pages.length)}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 px-4 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-red hover:text-red-deep"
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
                  itemIndex === index ? 'w-7 bg-red' : 'w-2.5 bg-ink/20 hover:bg-ink/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onChange((index + 1) % pages.length)}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 px-4 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-red hover:text-red-deep"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
