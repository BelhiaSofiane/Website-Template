import { advancedContent as content } from '../../../data/demoContent'

export default function PlaybooksPage() {
  const outcomes = [
    'Reduce strategic guesswork with clear decision frameworks',
    'Align leadership around one operating language',
    'Turn insights into weekly execution rituals',
  ]
  const methodology = [
    {
      step: '01',
      title: 'Field interviews',
      desc: 'We gather playbook input from founders and operators currently shipping through similar constraints.',
    },
    {
      step: '02',
      title: 'Pattern extraction',
      desc: 'Decision patterns are mapped into repeatable models with clear trade-offs and edge cases.',
    },
    {
      step: '03',
      title: 'Operator review',
      desc: 'Drafts are reviewed by active team leads to pressure test assumptions against current market reality.',
    },
    {
      step: '04',
      title: 'Execution packaging',
      desc: 'Final output includes templates, checkpoints, and weekly rituals teams can run immediately.',
    },
  ]
  const featuredQuote = content.testimonials[0]

  return (
    <>
      <section className="border-b border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
            Playbook Library
          </p>
          <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Multi-chapter guides for high-growth teams
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-600">
            Every playbook is written for teams in motion: concrete frameworks, examples from real companies,
            and implementation checklists your team can run immediately.
          </p>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {outcomes.map((item) => (
              <p key={item} className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
              Chapter Preview
            </p>
            <h2 className="mt-2 text-2xl font-bold text-neutral-900 sm:text-3xl">
              What you actually get inside each playbook
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Each guide includes a practical table of contents so teams can jump to the exact decision they need this week.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {content.playbooks.map((pb) => (
              <article key={pb.title} className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <h3 className="text-base font-semibold text-neutral-900">{pb.title}</h3>
                <p className="mt-1 text-xs text-neutral-500">{pb.readTime}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    View table of contents
                  </summary>
                  <ol className="mt-3 space-y-2 text-sm text-neutral-700">
                    {pb.toc.map((item, index) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-0.5 text-xs font-semibold text-emerald-700">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-neutral-50 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
            Methodology
          </p>
          <h2 className="mt-2 text-2xl font-bold text-neutral-900 sm:text-3xl">
            How every playbook is built
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((item) => (
              <article key={item.step} className="rounded-xl border border-neutral-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{item.step}</p>
                <h3 className="mt-2 text-sm font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">Reader Voice</p>
          <blockquote className="mt-3 text-lg leading-relaxed text-neutral-700 sm:text-xl">
            &ldquo;{featuredQuote.quote}&rdquo;
          </blockquote>
          <p className="mt-4 text-sm font-semibold text-neutral-900">{featuredQuote.author}</p>
          <p className="text-xs text-neutral-500">{featuredQuote.role}</p>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
          <h2 className="text-xl font-bold text-neutral-900">Need a team recommendation?</h2>
          <p className="mt-2 text-sm text-neutral-700">
            Tell us your stage and we will suggest the 3 best playbooks for your next quarter.
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Get a tailored reading path
          </button>
        </div>
      </section>
    </>
  )
}
