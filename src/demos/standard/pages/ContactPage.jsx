import { useState } from 'react'
import { standardContent as content } from '../../../data/demoContent'
import PageHeader from '../components/PageHeader'

const STATES = { idle: 'idle', loading: 'loading', success: 'success' }

export default function ContactPage() {
  const [status, setStatus] = useState(STATES.idle)

  function handleSubmit(e) {
    e.preventDefault()
    setStatus(STATES.loading)
    setTimeout(() => setStatus(STATES.success), 1800)
  }

  function handleReset() {
    setStatus(STATES.idle)
  }

  return (
    <section>
      <PageHeader
        title="Submit a Tip"
        subtitle="Demo-only intake pattern for a civic archive. In a real site, submissions would route to the listed investigating agency."
      />
      <div className="mx-auto max-w-lg px-4 py-14 sm:px-6 sm:py-16">

        {status === STATES.success ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-neutral-700 bg-neutral-900/60 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-700/50 bg-red-950/60">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-red-400" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-neutral-100">Tip received</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-500 sm:text-base">
                Your submission has been logged. In a real system it would be routed to the investigating agency within 24 hours.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-400 transition-colors hover:border-red-600 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Submit another tip
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-xl border border-neutral-800 bg-neutral-900/60 p-6"
          >
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Your Name (optional)
              </span>
              <input
                type="text"
                placeholder="Anonymous submissions accepted"
                disabled={status === STATES.loading}
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600 transition-colors focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 disabled:opacity-50"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Email
              </span>
              <input
                type="email"
                placeholder="For follow-up only — never shared"
                disabled={status === STATES.loading}
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600 transition-colors focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 disabled:opacity-50"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Related Case (if known)
              </span>
              <input
                type="text"
                placeholder="Case name or reference"
                disabled={status === STATES.loading}
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600 transition-colors focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 disabled:opacity-50"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Your Information
              </span>
              <textarea
                rows={5}
                placeholder="Describe what you know. Include dates, locations, or names if possible."
                disabled={status === STATES.loading}
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600 transition-colors focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 disabled:opacity-50"
              />
            </label>

            <button
              type="submit"
              disabled={status === STATES.loading}
              aria-busy={status === STATES.loading}
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              {status === STATES.loading ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Encrypting &amp; sending…
                </>
              ) : (
                'Submit Securely'
              )}
            </button>

            <p className="text-center text-xs text-neutral-600">
              Reach us directly at{' '}
              <a
                href={`mailto:${content.footer.email}`}
                className="text-red-500 transition-colors hover:text-red-400"
              >
                {content.footer.email}
              </a>
            </p>
          </form>
        )}

        <section className="mt-6 rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
          <h3 className="text-sm font-semibold text-neutral-100">What happens after submission?</h3>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-500 sm:text-sm">
            <li>1. The form blocks default submission because this is a frontend-only demo.</li>
            <li>2. A production version would send tips to a secure backend or agency workflow.</li>
            <li>3. Case-specific contact details remain available in the original public dataset.</li>
          </ol>
        </section>
      </div>
    </section>
  )
}
