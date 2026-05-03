import { useState } from 'react'
import { standardContent as content } from '../../../data/demoContent'
import CaseModal from '../components/CaseModal'
import CaseCard from '../components/CaseCard'
import PageHeader from '../components/PageHeader'

function FeaturedCard({ article, onClick }) {
  return (
    <article
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60 transition-colors hover:border-neutral-600"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Open case details for ${article.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="relative h-48 overflow-hidden border-b border-neutral-800 bg-neutral-950 sm:h-56">
        <img
          src={article.image.src}
          alt={article.image.alt}
          className="h-full w-full object-cover opacity-65 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
        <div className="absolute left-4 top-4 rounded border border-red-900/70 bg-neutral-950/80 px-3 py-2 backdrop-blur-sm">
          <p className="text-[10px] uppercase tracking-[0.15em] text-red-500">Official Case File</p>
          <p className="mt-1 text-xs text-neutral-400">ID #{article.id}</p>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-red-500">
            {article.category}
          </span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-500">{article.readTime}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug text-neutral-100 transition-colors group-hover:text-red-400">
          {article.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">{article.excerpt}</p>
        <p className="mt-3 text-xs text-neutral-600">
          {article.date} · {article.location}
        </p>
        <p className="mt-2 text-[11px] font-medium text-red-500/60 transition-colors group-hover:text-red-400">
          Read case →
        </p>
      </div>
    </article>
  )
}

export default function HomePage() {
  const [selectedCase, setSelectedCase] = useState(null)
  const featured = content.cases.filter((c) => c.featured)
  const recent = content.cases.filter((c) => !c.featured)

  return (
    <div>
      {/* Hero */}
      <PageHeader
        eyebrow={content.tagline}
        title={content.hero.heading}
        subtitle={content.hero.subtext}
      >
        <button
          type="button"
          onClick={() => document.getElementById('latest-cases')?.scrollIntoView({ behavior: 'smooth' })}
          className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
        >
          {content.hero.cta}
        </button>
      </PageHeader>

      <section id="latest-cases" className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-red-500">
                Lead Investigation
              </p>
              {featured[0] && (
                <FeaturedCard article={featured[0]} onClick={() => setSelectedCase(featured[0])} />
              )}
            </div>

            <aside className="lg:col-span-1">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                Breaking Updates
              </p>
              <div className="space-y-3">
                {[...(featured[1] ? [featured[1]] : []), ...recent.slice(0, 3)].map((a) => (
                  <CaseCard key={a.title} caseItem={a} compact onClick={() => setSelectedCase(a)} />
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-800 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Additional Reads
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.slice(3).map((a) => (
              <CaseCard key={a.title} caseItem={a} onClick={() => setSelectedCase(a)} />
            ))}
          </div>
        </div>
      </section>

      {selectedCase && (
        <CaseModal caseItem={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </div>
  )
}
