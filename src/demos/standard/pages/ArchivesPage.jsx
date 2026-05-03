import { useState } from 'react'
import { standardContent as content } from '../../../data/demoContent'
import CaseModal from '../components/CaseModal'
import CaseCard from '../components/CaseCard'
import PageHeader from '../components/PageHeader'

function groupByDecade(cases) {
  return cases.reduce((acc, item) => {
    const year = item.date.split(' ').at(-1)
    const decade = year ? `${Math.floor(Number(year) / 10) * 10}s` : 'Unknown'
    if (!acc[decade]) acc[decade] = []
    acc[decade].push(item)
    return acc
  }, {})
}

export default function ArchivesPage() {
  const [selectedCase, setSelectedCase] = useState(null)
  const grouped = groupByDecade(content.cases)
  // Sort decades newest-first
  const groups = Object.entries(grouped).sort(([a], [b]) => Number(b) - Number(a))

  return (
    <section>
      <PageHeader
        title="Archive Timeline"
        subtitle="Chronological index of cases grouped by decade. Click any entry to read its details."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-3">
            <p className="text-xs uppercase tracking-wider text-neutral-500">Entries</p>
            <p className="mt-1 text-xl font-bold text-red-400">{content.cases.length}</p>
          </div>
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-3">
            <p className="text-xs uppercase tracking-wider text-neutral-500">Decades Covered</p>
            <p className="mt-1 text-xl font-bold text-red-400">{groups.length}</p>
          </div>
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-3">
            <p className="text-xs uppercase tracking-wider text-neutral-500">Homicide Cases</p>
            <p className="mt-1 text-xl font-bold text-red-400">
              {content.cases.filter((c) => c.category === 'Homicide').length}
            </p>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-10">
          {groups.map(([decade, cases]) => (
            <section
              key={decade}
              aria-labelledby={`archive-${decade}`}
            >
              <h3
                id={`archive-${decade}`}
                className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-red-500"
              >
                {decade}
              </h3>
              <div className="space-y-3 border-l border-neutral-800 pl-4">
                {cases.map((article) => (
                  <CaseCard key={article.id} caseItem={article} compact onClick={() => setSelectedCase(article)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {selectedCase && (
        <CaseModal caseItem={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </section>
  )
}
