import PricingSection from '../sections/PricingSection'

export default function PricingPage() {
  const faqs = [
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. You can cancel in one click and keep access until the end of your billing cycle.',
    },
    {
      q: 'Do you offer team discounts?',
      a: 'Teams with 20+ seats get volume pricing and onboarding support from our editorial ops team.',
    },
    {
      q: 'Is there a student or nonprofit plan?',
      a: 'Yes. We offer discounted access for students, researchers, and nonprofit operators.',
    },
  ]

  return (
    <>
      <section className="border-b border-neutral-200 bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-600">
            Membership
          </p>
          <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Choose the plan that matches your stage
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-600">
            From solo founders to leadership teams, each plan is built to support decision-making,
            alignment, and execution speed.
          </p>
        </div>
      </section>
      <PricingSection />
      <section className="border-t border-neutral-200 bg-neutral-50 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-neutral-900">FAQ</h2>
          <div className="mt-5 space-y-3">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-xl border border-neutral-200 bg-white p-4">
                <h3 className="text-sm font-semibold text-neutral-900">{item.q}</h3>
                <p className="mt-1 text-sm text-neutral-600">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
