export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="border-b border-neutral-800 px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-red-500">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-3xl font-bold leading-snug tracking-tight text-neutral-100 sm:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  )
}
