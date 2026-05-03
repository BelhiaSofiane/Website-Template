import { useEffect, useRef } from 'react'
import { standardContent as content } from '../../../data/demoContent'

const CATEGORY_COLORS = {
  Homicide: 'text-red-400 border-red-900/60 bg-red-950/40',
  'Missing Person': 'text-amber-400 border-amber-900/60 bg-amber-950/40',
  'Unidentified Remains': 'text-purple-400 border-purple-900/60 bg-purple-950/40',
}

export default function CaseModal({ caseItem, onClose }) {
  const overlayRef = useRef(null)
  const closeButtonRef = useRef(null)

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Focus the close button on mount
  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  // Close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Close on backdrop click
  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose()
  }

  const categoryStyle =
    CATEGORY_COLORS[caseItem.category] ?? 'text-neutral-400 border-neutral-700 bg-neutral-800/40'

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm" aria-hidden="true" />

      {/* Panel */}
      <article className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-900 shadow-2xl">
        {/* Hero image */}
        <div className="relative h-48 w-full overflow-hidden sm:h-56">
          <img
            src={caseItem.image.src}
            alt={caseItem.image.alt}
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />

          {/* Close button top-right */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case details"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-600 bg-neutral-900/80 text-neutral-300 backdrop-blur-sm transition-colors hover:border-neutral-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Case ID badge bottom-left */}
          <p className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.15em] text-red-400">
            Case #{caseItem.id}
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          {/* Category + date row */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider',
                categoryStyle,
              ].join(' ')}
            >
              {caseItem.category}
            </span>
            <span className="text-xs text-neutral-600">{caseItem.date}</span>
          </div>

          {/* Title */}
          <h2 id="case-modal-title" className="mt-3 text-xl font-bold leading-snug text-neutral-100 sm:text-2xl">
            {caseItem.title}
          </h2>

          {/* Location + agency */}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
            <span>
              <span className="uppercase tracking-wider text-neutral-600">Location </span>
              {caseItem.location}
            </span>
            <span>
              <span className="uppercase tracking-wider text-neutral-600">Agency </span>
              {caseItem.agency}
            </span>
          </div>

          {/* Divider */}
          <div className="my-4 border-t border-neutral-800" />

          {/* Case brief */}
          <div className="max-w-prose">
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">{caseItem.excerpt}</p>

            <div className="mt-5 rounded-lg border border-neutral-800 bg-neutral-950/60 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Case Details</h3>
              <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                <div>
                  <dt className="uppercase tracking-wider text-neutral-600">Case ID</dt>
                  <dd className="mt-1 text-neutral-300">{caseItem.id}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-neutral-600">Date</dt>
                  <dd className="mt-1 text-neutral-300">{caseItem.date}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-neutral-600">Location</dt>
                  <dd className="mt-1 text-neutral-300">{caseItem.location}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-neutral-600">Agency</dt>
                  <dd className="mt-1 text-neutral-300">{caseItem.agency}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[11px] text-neutral-600">
              Source:{' '}
              <a
                href={content.archives.source.url}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-500 transition-colors hover:text-red-400"
              >
                Virginia Open Data · Virginia State Police
              </a>
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-neutral-700 px-4 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:border-red-700 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
            >
              Close
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
