import { useState } from 'react'
import { standardContent as content } from '../../../data/demoContent'
import CaseModal from '../components/CaseModal'
import CaseCard from '../components/CaseCard'
import PageHeader from '../components/PageHeader'

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCase, setSelectedCase] = useState(null)
  const allCases = content.cases
  const filteredCases =
    activeCategory === 'All'
      ? allCases
      : allCases.filter((article) => article.category === activeCategory)

  return (
    <div>
      {/* Header */}
      <PageHeader
        title="Case Archives"
        subtitle="Browse normalized public records from the Virginia State Police cold case dataset."
      >
        <div className="flex flex-wrap gap-2">
          {content.archives.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={[
                'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
                activeCategory === cat
                  ? 'bg-red-700 text-white'
                  : 'border border-neutral-700 text-neutral-400 hover:border-red-600 hover:text-red-400',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-neutral-600">
          Showing {filteredCases.length} of {allCases.length} cases
        </p>
      </PageHeader>

      {/* Grid */}
      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((article) => (
              <CaseCard key={article.title} caseItem={article} onClick={() => setSelectedCase(article)} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-800 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl font-bold text-neutral-100">Coverage Intelligence</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base">
            Quick snapshot of the imported Virginia cold case records used in this demo.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <article className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
              <p className="text-xs uppercase tracking-wider text-neutral-500">Imported Cases</p>
              <p className="mt-2 text-2xl font-bold text-red-400">{allCases.length}</p>
            </article>
            <article className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
              <p className="text-xs uppercase tracking-wider text-neutral-500">Source Records</p>
              <p className="mt-2 text-2xl font-bold text-red-400">{content.about.stats[0].value}</p>
            </article>
            <article className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
              <p className="text-xs uppercase tracking-wider text-neutral-500">Data Source</p>
              <p className="mt-2 text-lg font-bold text-red-400">Virginia Open Data</p>
            </article>
          </div>
        </div>
      </section>

      {selectedCase && (
        <CaseModal caseItem={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </div>
  )
}
