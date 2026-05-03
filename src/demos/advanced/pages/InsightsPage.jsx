import HeroSection from '../sections/HeroSection'
import FeaturesSection from '../sections/FeaturesSection'

export default function InsightsPage() {
  const latestBriefs = [
    {
      title: 'Founder Memo: Why teams stall after PMF',
      desc: 'A practical operating memo on org design, hiring sequence, and avoiding post-PMF chaos.',
      tag: 'Operator Memo',
    },
    {
      title: 'Growth Lab: Improving activation in 14 days',
      desc: 'A tactical sprint template to identify activation blockers and ship measurable improvements.',
      tag: 'Growth Lab',
    },
    {
      title: 'Board Pack Template for seed-stage teams',
      desc: 'The exact structure used by high-performing founders to turn updates into strategic alignment.',
      tag: 'Template',
    },
  ]

  return (
    <>
      <HeroSection />
      <section className="border-y border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
                This Week
              </p>
              <h2 className="mt-2 text-2xl font-bold text-neutral-900 sm:text-3xl">
                Editorial Briefs
              </h2>
            </div>
            <button
              type="button"
              className="rounded-md border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              View all briefs
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {latestBriefs.map((item) => (
              <article key={item.title} className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{item.tag}</p>
                <h3 className="mt-2 text-sm font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FeaturesSection />
    </>
  )
}
