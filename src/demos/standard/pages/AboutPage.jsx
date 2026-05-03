import { standardContent as content } from '../../../data/demoContent'
import PageHeader from '../components/PageHeader'

export default function AboutPage() {
  return (
    <div>
      {/* Intro */}
      <PageHeader
        title={content.about.heading}
        subtitle={content.about.description}
      />

      {/* Stats */}
      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {content.about.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-red-500">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="border-t border-neutral-800 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="mb-4 text-xl font-bold text-neutral-100">Our Mission</h2>
          {content.about.mission.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Editorial process */}
      <section className="border-t border-neutral-800 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-bold text-neutral-100">How the archive is built</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {content.about.steps.map((step) => (
              <article key={step.step} className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-500">{step.step}</p>
                <h3 className="mt-1 text-sm font-semibold text-neutral-100">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
