import { useState } from 'react'
import { Link } from 'react-router-dom'
import { starterContent as content } from '../../data/demoContent'

function ServiceIcon({ name }) {
  const iconClass = 'h-5 w-5 text-cyan-700'

  if (name === 'brand') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16.5V20h3.5L19 8.5 15.5 5 4 16.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.5 6 3.5 3.5" />
      </svg>
    )
  }

  if (name === 'local') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={iconClass} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 19.5h8M10 16.5v3M14 16.5v3" />
    </svg>
  )
}

export default function StarterDemo() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <header className="border-b border-slate-200 bg-white/95">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-xl font-bold tracking-tight text-slate-900">
            {content.brand}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex rounded-md border border-slate-300 bg-white p-1.5 text-slate-800 sm:hidden"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <ul className="hidden items-center gap-5 sm:flex" aria-label="Section navigation">
              {content.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-slate-500 transition-colors hover:text-cyan-700"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/"
              className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 transition-colors hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Back to Portfolio
            </Link>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-slate-200 px-4 py-3 sm:hidden">
            <ul className="space-y-2">
              {content.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-md px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">
              {content.tagline}
            </p>
            <h1 className="text-3xl font-bold leading-snug tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {content.hero.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.hero.subtext}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="rounded-full bg-cyan-700 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                {content.hero.cta}
              </a>
              <a
                href="#testimonials"
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-y border-slate-200 bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">What we do</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {content.services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-shadow hover:shadow-md"
                >
                  <div className="inline-flex rounded-lg border border-cyan-100 bg-cyan-50 p-2">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">How it works</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {content.process.map((step) => (
                <article key={step.step} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-sm font-semibold tracking-wide text-cyan-700">{step.step}</p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-slate-200 bg-slate-900 px-4 py-12 sm:px-6">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.stats.map((stat) => (
              <article key={stat.label} className="rounded-xl border border-slate-700 bg-slate-800 p-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-300">{stat.label}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">What clients say</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {content.testimonials.map((item) => (
                <article key={item.author} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm leading-relaxed text-slate-700">"{item.quote}"</p>
                  <p className="mt-4 text-sm font-semibold text-slate-900">{item.author}</p>
                  <p className="text-xs text-slate-500">{item.business}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="contact" className="px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl rounded-2xl border border-cyan-200 bg-cyan-50 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{content.cta.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{content.cta.subtext}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${content.cta.secondary}`}
                className="rounded-full bg-cyan-700 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cyan-50"
              >
                {content.cta.primary}
              </a>
              <a
                href={`mailto:${content.cta.secondary}`}
                className="text-sm font-medium text-cyan-800 transition-colors hover:text-cyan-700"
              >
                {content.cta.secondary}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>&copy; {content.footer.copy}</span>
          <a
            href={`mailto:${content.footer.email}`}
            className="transition-colors hover:text-cyan-700"
          >
            {content.footer.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
