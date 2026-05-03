import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { advancedContent as content } from '../../../data/demoContent'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function TestimonialsSection() {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const intervalRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeQuote = content.testimonials[activeIndex]

  useEffect(() => {
    if (prefersReducedMotion()) return

    const anim = gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.12,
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
  }, [])

  useEffect(() => {
    if (prefersReducedMotion() || isPaused) return undefined

    intervalRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.testimonials.length)
    }, 5000)

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [isPaused])

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion()) return undefined

    const transition = gsap.fromTo(
      cardRef.current,
      { opacity: 0.5, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
    )

    return () => transition.kill()
  }, [activeIndex])

  const initials = activeQuote.author
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-neutral-200 bg-neutral-50 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="testimonials-heading"
          className="mb-8 text-center text-2xl font-bold text-neutral-900 sm:text-3xl"
        >
          What operators are saying
        </h2>

        <blockquote
          ref={cardRef}
          tabIndex={0}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-sm font-bold text-emerald-700">
            {initials}
          </div>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-neutral-700 sm:text-xl">
            &ldquo;{activeQuote.quote}&rdquo;
          </p>
          <footer className="mt-6">
            <p className="text-sm font-semibold text-neutral-900">{activeQuote.author}</p>
            <p className="text-xs text-neutral-400">{activeQuote.role}</p>
          </footer>
        </blockquote>

        <div className="mt-6 flex justify-center gap-2" aria-label="Testimonial navigation">
          {content.testimonials.map((item, i) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show testimonial from ${item.author}`}
              className={[
                'h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
                activeIndex === i ? 'w-8 bg-emerald-500' : 'w-2.5 bg-neutral-300 hover:bg-neutral-400',
              ].join(' ')}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-neutral-500">
          {isPaused ? 'Autoplay paused' : 'Autoplay every 5 seconds'}
        </p>
      </div>
    </section>
  )
}
