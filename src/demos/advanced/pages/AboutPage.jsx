import TestimonialsSection from '../sections/TestimonialsSection'

export default function AboutPage() {
  const principles = [
    {
      title: 'Signal over noise',
      desc: 'Every article must lead to a decision, not just an opinion.',
    },
    {
      title: 'Operator-grade detail',
      desc: 'We publish frameworks with implementation depth, examples, and trade-offs.',
    },
    {
      title: 'Execution-first',
      desc: 'If a founder cannot apply it this week, it does not ship.',
    },
  ]

  return (
    <>
      <section className="border-b border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
            About Inflection
          </p>
          <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Built by operators, written for operators
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-600">
            Inflection publishes high-signal strategy content from founders, product leaders,
            and growth operators who have built real companies at scale.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <h2 className="text-sm font-semibold text-neutral-900">{item.title}</h2>
                <p className="mt-1 text-sm text-neutral-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TestimonialsSection />
      <section className="border-t border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold text-neutral-900">Editorial team</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Our contributors include ex-heads of growth, product leads, and repeat founders from B2B SaaS,
            fintech, and developer tools.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-neutral-200 bg-white p-3 text-sm text-neutral-700">Growth operators</div>
            <div className="rounded-lg border border-neutral-200 bg-white p-3 text-sm text-neutral-700">Product strategists</div>
            <div className="rounded-lg border border-neutral-200 bg-white p-3 text-sm text-neutral-700">Founders & CEOs</div>
          </div>
        </div>
      </section>
    </>
  )
}
