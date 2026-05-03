import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { advancedContent as content } from '../../../data/demoContent'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-emerald-500"
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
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

export default function PricingSection() {
  const [billingMode, setBillingMode] = useState('monthly')
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const priceRefs = useRef([])
  const parsedPlans = useMemo(
    () =>
      content.pricing.map((plan) => ({
        ...plan,
        monthlyNumeric: Number(String(plan.price).replace(/[^0-9]/g, '')) || 0,
        yearlyNumeric: Number(String(plan.yearlyPrice).replace(/[^0-9]/g, '')) || 0,
      })),
    []
  )

  useEffect(() => {
    if (prefersReducedMotion()) return

    const cards = cardRefs.current.filter(Boolean)

    const anim = gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [])

  useEffect(() => {
    const priceEls = priceRefs.current.filter(Boolean)
    if (!priceEls.length) return

    const tweens = priceEls.map((el, index) => {
      const plan = parsedPlans[index]
      if (!plan || (plan.monthlyNumeric === 0 && plan.yearlyNumeric === 0)) {
        el.textContent = 'Free'
        return null
      }

      const target = billingMode === 'monthly' ? plan.monthlyNumeric : plan.yearlyNumeric
      const counter = { value: Number(el.dataset.value || 0) }

      return gsap.to(counter, {
        value: target,
        duration: 0.55,
        ease: 'power2.out',
        onUpdate: () => {
          const rounded = Math.round(counter.value)
          el.dataset.value = String(rounded)
          el.textContent = `$${rounded}`
        },
      })
    })

    return () => {
      tweens.forEach((tween) => tween?.kill())
    }
  }, [billingMode, parsedPlans])

  useEffect(() => {
    if (prefersReducedMotion()) return

    const featuredCard = cardRefs.current.find((_, index) => parsedPlans[index]?.highlighted)
    if (!featuredCard) return undefined

    const bob = gsap.to(featuredCard, {
      y: -3,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => bob.kill()
  }, [parsedPlans])

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-heading"
      className="px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2
            id="pricing-heading"
            className="text-2xl font-bold text-neutral-900 sm:text-3xl"
          >
            Access for every stage
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Free insights forever. Upgrade for playbooks, templates, and community.
          </p>
          <div className="mt-5 inline-flex items-center rounded-full border border-neutral-200 bg-white p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setBillingMode('monthly')}
              aria-pressed={billingMode === 'monthly'}
              className={[
                'rounded-full px-3 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
                billingMode === 'monthly'
                  ? 'bg-emerald-600 text-white'
                  : 'text-neutral-600 hover:bg-neutral-100',
              ].join(' ')}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingMode('yearly')}
              aria-pressed={billingMode === 'yearly'}
              className={[
                'rounded-full px-3 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
                billingMode === 'yearly'
                  ? 'bg-emerald-600 text-white'
                  : 'text-neutral-600 hover:bg-neutral-100',
              ].join(' ')}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 sm:items-start">
          {parsedPlans.map((plan, i) => (
            <article
              key={plan.name}
              ref={(el) => {
                if (el) cardRefs.current[i] = el
              }}
              aria-label={`${plan.name} plan`}
              className={[
                'relative flex flex-col rounded-xl p-5',
                plan.highlighted
                  ? 'ring-2 ring-emerald-500 bg-emerald-50/50 sm:scale-105'
                  : 'border border-neutral-200 bg-white',
              ].join(' ')}
            >
              {plan.highlighted && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white shadow-sm">
                  Recommended
                </div>
              )}

              <h3 className="text-base font-semibold text-neutral-900">{plan.name}</h3>
              <p className="mt-1 text-xs text-neutral-500">{plan.description}</p>

              <p className="mt-4">
                <span
                  ref={(el) => {
                    if (el) priceRefs.current[i] = el
                  }}
                  data-value={billingMode === 'monthly' ? plan.monthlyNumeric : plan.yearlyNumeric}
                  className="text-3xl font-bold text-neutral-900"
                >
                  {billingMode === 'monthly'
                    ? plan.price
                    : plan.yearlyPrice}
                </span>
                {(plan.period || plan.yearlyPrice !== 'Free') && (
                  <span className="text-sm text-neutral-400">
                    {billingMode === 'monthly' ? '/month' : '/year'}
                  </span>
                )}
              </p>

              <ul aria-label={`${plan.name} features`} className="mt-5 flex flex-col gap-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-neutral-600">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                aria-label={`Choose ${plan.name}`}
                className={[
                  'mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                  plan.highlighted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-600'
                    : 'bg-neutral-900 text-white hover:bg-neutral-700 focus-visible:ring-neutral-900',
                ].join(' ')}
              >
                {plan.price === 'Free' ? 'Get Started' : 'Subscribe'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
