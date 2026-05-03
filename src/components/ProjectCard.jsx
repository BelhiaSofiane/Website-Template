import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TechBadge from './TechBadge'

gsap.registerPlugin(ScrollTrigger)

const tierStyles = {
  starter: {
    border: 'border border-neutral-200',
    bg: 'bg-white',
    cta: 'bg-neutral-900 text-white hover:bg-neutral-700 focus-visible:ring-neutral-900',
    demo: 'text-neutral-500 hover:text-neutral-900 focus-visible:ring-neutral-500',
    check: 'text-neutral-400',
  },
  standard: {
    border: 'ring-2 ring-indigo-500',
    bg: 'bg-white',
    cta: 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-600',
    demo: 'text-indigo-500 hover:text-indigo-700 focus-visible:ring-indigo-500',
    check: 'text-indigo-500',
  },
  advanced: {
    border: 'ring-2 ring-amber-400',
    bg: 'bg-gradient-to-br from-neutral-50 to-amber-50',
    cta: 'bg-amber-500 text-white hover:bg-amber-400 focus-visible:ring-amber-500',
    demo: 'text-amber-600 hover:text-amber-800 focus-visible:ring-amber-500',
    check: 'text-amber-500',
  },
}

function CheckIcon({ className }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      width="16"
      height="16"
    >
      <path
        d="M3 8l3.5 3.5 6.5-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ProjectCard({ project }) {
  const { tier, title, description, features, techStack, highlighted, badges } = project
  const styles = tierStyles[tier]
  const isAdvanced = tier === 'advanced'

  const cardRef = useRef(null)
  const featureRefs = useRef([])

  useEffect(() => {
    if (!isAdvanced) return

    const card = cardRef.current
    const featureItems = featureRefs.current.filter(Boolean)

    // Card entrance animation
    const cardAnim = gsap.fromTo(
      card,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Staggered feature list items
    const featureAnim = gsap.fromTo(
      featureItems,
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        ease: 'power1.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      cardAnim.scrollTrigger?.kill()
      cardAnim.kill()
      featureAnim.scrollTrigger?.kill()
      featureAnim.kill()
    }
  }, [isAdvanced])

  return (
    <article
      ref={cardRef}
      aria-label={`${title} — ${tier} tier project`}
      className={[
        'relative flex flex-col rounded-2xl p-6 shadow-sm',
        'transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg',
        styles.border,
        styles.bg,
        isAdvanced ? 'lg:scale-105' : '',
        // Set initial opacity to 1 for non-advanced; GSAP sets advanced to 0 before animating
        isAdvanced ? 'opacity-100' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Most Popular badge — Standard only */}
      {highlighted && (
        <div
          aria-label="Most popular tier"
          className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow"
        >
          Most Popular
        </div>
      )}

      {/* Premium indicator badges — Advanced only */}
      {badges.length > 0 && (
        <ul aria-label="Quality indicators" className="mb-4 flex flex-wrap gap-2">
          {badges.map((badge) => (
            <li
              key={badge}
              className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700"
            >
              {badge}
            </li>
          ))}
        </ul>
      )}

      {/* Mini browser-style preview */}
      <div
        role="img"
        aria-label={`${title} preview`}
        className="group/preview mb-5 overflow-hidden rounded-xl border border-neutral-200 bg-white"
      >
        <div className="flex items-center gap-1 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 rounded bg-white px-2 py-0.5 text-[10px] text-neutral-500">
            /demo/{tier}
          </span>
        </div>
        <div
          className={[
            'h-32 p-3 transition-transform duration-200 group-hover/preview:scale-[1.02]',
            tier === 'starter'
              ? 'bg-amber-50'
              : tier === 'standard'
                ? 'bg-neutral-900'
                : 'bg-emerald-50',
          ].join(' ')}
        >
          {tier === 'starter' && (
            <div className="grid h-full grid-cols-3 gap-2">
              <div className="rounded bg-amber-200/80" />
              <div className="rounded bg-orange-200/80" />
              <div className="rounded bg-yellow-200/80" />
            </div>
          )}
          {tier === 'standard' && (
            <div className="space-y-2">
              <div className="h-3 w-24 rounded bg-red-800/70" />
              <div className="h-2 w-full rounded bg-neutral-700" />
              <div className="h-2 w-10/12 rounded bg-neutral-700" />
              <div className="h-2 w-8/12 rounded bg-neutral-700" />
            </div>
          )}
          {tier === 'advanced' && (
            <div className="grid h-full grid-cols-2 gap-2">
              <div className="rounded bg-emerald-200" />
              <div className="rounded bg-emerald-100" />
              <div className="col-span-2 rounded bg-white" />
            </div>
          )}
        </div>
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col">
        <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{description}</p>

        {/* Feature list */}
        <ul aria-label={`${title} features`} className="mt-4 flex flex-col gap-2">
          {features.map((feature, i) => (
            <li
              key={feature}
              ref={(el) => { featureRefs.current[i] = el }}
              className="flex items-center gap-2 text-sm text-neutral-700"
            >
              <CheckIcon className={`shrink-0 ${styles.check}`} />
              {feature}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            aria-label={`View details for ${title}`}
            className={[
              'rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
              'border-neutral-300 text-neutral-700 hover:bg-neutral-100 focus-visible:ring-neutral-500',
            ].join(' ')}
          >
            View Details
          </button>
          <Link
            to={`/demo/${tier}`}
            aria-label={`View live demo for ${title}`}
            className={[
              'rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
              styles.cta,
            ].join(' ')}
          >
            Live Demo
          </Link>
        </div>
      </div>
    </article>
  )
}
