export default function CaseCard({ caseItem, onClick, compact = false }) {
  const baseClasses = compact
    ? 'group flex cursor-pointer gap-4 rounded-lg border border-neutral-800/60 bg-neutral-900/40 p-4 transition-colors hover:border-neutral-600'
    : 'group flex cursor-pointer flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-5 transition-colors hover:border-neutral-600'

  return (
    <article
      className={baseClasses}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Open case details for ${caseItem.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {compact ? (
        <img
          src={caseItem.image.src}
          alt={caseItem.image.alt}
          loading="lazy"
          className="hidden h-20 w-20 shrink-0 rounded-lg border border-neutral-700 object-cover opacity-70 sm:block"
        />
      ) : (
        <div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg border border-neutral-700 bg-neutral-950">
          <img
            src={caseItem.image.src}
            alt={caseItem.image.alt}
            loading="lazy"
            className="h-full w-full object-cover opacity-65 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 to-transparent" />
          <p className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.15em] text-red-400">
            Case #{caseItem.id}
          </p>
        </div>
      )}

      <div className="flex-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-red-500/80">
            {caseItem.category}
          </span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-500">{caseItem.readTime}</span>
        </div>
        <h3
          className={[
            'mt-1.5 font-semibold text-neutral-200 transition-colors group-hover:text-red-400',
            compact ? 'text-sm' : 'text-base',
          ].join(' ')}
        >
          {caseItem.title}
        </h3>
        <p
          className={[
            'mt-2 leading-relaxed text-neutral-500',
            compact ? 'text-xs line-clamp-2' : 'text-sm line-clamp-3',
          ].join(' ')}
        >
          {caseItem.excerpt}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-neutral-600">{caseItem.date}</p>
            <p className="mt-0.5 text-xs text-neutral-600">{caseItem.location}</p>
          </div>
          <span className="text-[11px] font-medium text-red-500/50 transition-colors group-hover:text-red-400">
            View →
          </span>
        </div>
      </div>
    </article>
  )
}
