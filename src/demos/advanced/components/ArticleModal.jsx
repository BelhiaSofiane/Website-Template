import { useEffect, useRef } from 'react'

function trapFocus(event, container) {
  if (event.key !== 'Tab' || !container) return

  const focusables = container.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )

  if (!focusables.length) return

  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement

  if (event.shiftKey && active === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

export default function ArticleModal({ article, onClose }) {
  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
      trapFocus(event, panelRef.current)
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  function onBackdropClick(event) {
    if (event.target === overlayRef.current) {
      onClose()
    }
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      onClick={onBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="absolute inset-0 bg-neutral-950/75 backdrop-blur-sm" aria-hidden="true" />

      <article
        ref={panelRef}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-white/10 bg-neutral-950 text-neutral-100 shadow-2xl"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-neutral-200 transition-colors hover:border-emerald-300/70 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          aria-label="Close article details"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative h-64 border-b border-white/10 sm:h-80">
          <img src={article.image.src} alt={article.image.alt} className="h-full w-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
          <div className="absolute bottom-5 left-6">
            <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200">
              {article.category}
            </span>
            <p className="mt-3 text-xs text-neutral-300">{article.readTime}</p>
            <h2 id="article-modal-title" className="mt-1 max-w-2xl text-2xl font-bold text-white sm:text-3xl">
              {article.title}
            </h2>
          </div>
        </div>

        <div className="space-y-4 px-6 py-6">
          <p className="text-sm leading-relaxed text-neutral-300">{article.excerpt}</p>
          <p className="text-sm leading-relaxed text-neutral-400">
            This article is part of Inflection's operator-grade editorial research. Members get full
            frameworks, teardown templates, and tactical implementation notes.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-xs uppercase tracking-wider text-neutral-500">Inflection Editorial Desk</span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-emerald-300/60 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Continue browsing
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
