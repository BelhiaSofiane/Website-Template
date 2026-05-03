import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { advancedContent as content } from '../../../data/demoContent'
import ArticleModal from '../components/ArticleModal'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function CategoryBadge({ category }) {
  const colorMap = {
    Fundraising: 'bg-violet-100 text-violet-700',
    Growth: 'bg-emerald-100 text-emerald-700',
    Operations: 'bg-sky-100 text-sky-700',
    Product: 'bg-amber-100 text-amber-700',
    Leadership: 'bg-rose-100 text-rose-700',
  }
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${colorMap[category] || 'bg-neutral-100 text-neutral-600'}`}>
      {category}
    </span>
  )
}

export default function FeaturesSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState(null)
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const categories = useMemo(
    () => ['All', ...new Set(content.insights.map((item) => item.category))],
    []
  )
  const filteredInsights = useMemo(() => {
    if (activeCategory === 'All') return content.insights
    return content.insights.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    if (prefersReducedMotion()) return

    cardRefs.current = cardRefs.current.slice(0, filteredInsights.length)
    const cards = cardRefs.current.filter(Boolean)
    if (!cards.length) return

    const anim = gsap.fromTo(
      cards,
      { opacity: 0, y: 34, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.48,
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [filteredInsights])

  return (
    <section
      ref={sectionRef}
      id="insights"
      aria-labelledby="insights-heading"
      className="border-t border-neutral-800 bg-neutral-950 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="insights-heading"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              Latest Insights
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Tactical frameworks from operators, not observers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={[
                  'rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
                  activeCategory === category
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/20 text-neutral-300 hover:border-emerald-400/40 hover:text-emerald-200',
                ].join(' ')}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div role="list" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredInsights.map((article, i) => (
            <article
              key={article.title}
              role="listitem"
              ref={(el) => {
                if (el) cardRefs.current[i] = el
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 p-0 transition-all hover:-translate-y-0.5 hover:border-emerald-400/40"
            >
              <img
                src={article.image.src}
                alt={article.image.alt}
                loading="lazy"
                className="h-44 w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <CategoryBadge category={article.category} />
                  <span className="text-xs text-neutral-400">{article.readTime}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-white transition-colors group-hover:text-emerald-200">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-300">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  aria-label={`Read ${article.title}`}
                  onClick={() => setActiveArticle(article)}
                  className="mt-4 self-start text-xs font-semibold text-emerald-300 transition-colors hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-1 focus-visible:ring-offset-neutral-950 rounded"
                >
                  Read article &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-neutral-500">
          Showing {filteredInsights.length} of {content.insights.length} insights
        </p>
      </div>

      {activeArticle && (
        <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      )}
    </section>
  )
}
