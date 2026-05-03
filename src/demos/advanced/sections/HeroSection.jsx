import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { advancedContent as content } from '../../../data/demoContent'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const VIDEO_SRC =
  'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4'
const VIDEO_POSTER = content.hero.image.src

export default function HeroSection() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const orbRef = useRef(null)
  const taglineRef = useRef(null)
  const headingRef = useRef(null)
  const subtextRef = useRef(null)
  const ctaRef = useRef(null)
  const panelRef = useRef(null)
  const headingWords = useMemo(() => content.hero.heading.split(' '), [])
  const reducedMotion = useMemo(() => prefersReducedMotion(), [])
  const [displayValues, setDisplayValues] = useState(() =>
    content.hero.metrics.map((m) => reducedMotion ? m.value : 0)
  )

  useEffect(() => {
    if (reducedMotion) return

    const counters = content.hero.metrics.map(() => ({ value: 0 }))
    const tweens = content.hero.metrics.map((metric, index) =>
      gsap.to(counters[index], {
        value: metric.value,
        duration: 1.4,
        delay: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          setDisplayValues((prev) => {
            const next = [...prev]
            next[index] = Math.round(counters[index].value)
            return next
          })
        },
      })
    )

    return () => tweens.forEach((t) => t.kill())
  }, [reducedMotion])

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const video = videoRef.current
    if (!video) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.src = VIDEO_SRC
          video.load()
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const targets = [taglineRef.current, headingRef.current, subtextRef.current, ctaRef.current, panelRef.current].filter(Boolean)

    gsap.set(targets, { opacity: 0, y: 20 })

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.4 })
      .to(headingRef.current, { opacity: 1, y: 0, duration: 0.5 }, '-=0.2')
      .to(subtextRef.current, { opacity: 1, y: 0, duration: 0.5 }, '-=0.25')
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.4 }, '-=0.2')
      .to(panelRef.current, { opacity: 1, y: 0, duration: 0.55 }, '-=0.3')

    const parallax = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        if (orbRef.current) {
          gsap.set(orbRef.current, { y: self.progress * 70 })
        }
      },
    })

    return () => {
      tl.kill()
      parallax.kill()
    }
  }, [])

  function handleVideoReady() {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => {})
    gsap.to(video, { opacity: 0.30, duration: 0.7, ease: 'power1.in' })
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-neutral-800 bg-neutral-950 px-4 py-16 sm:px-6 sm:py-20 lg:py-28"
    >
      {/* Background video layer */}
      <div className="absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          poster={VIDEO_POSTER}
          muted
          loop
          playsInline
          preload="none"
          onCanPlayThrough={handleVideoReady}
          className="h-full w-full object-cover opacity-0"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/80 to-neutral-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(16,185,129,0.18),transparent_44%),radial-gradient(circle_at_80%_95%,rgba(34,211,238,0.12),transparent_40%)]" />
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p
            ref={taglineRef}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300"
          >
            {content.tagline}
          </p>
          <h1
            id="hero-heading"
            ref={headingRef}
            className="text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {headingWords.map((word, index) => (
              <span key={`${word}-${index}`} className="mr-2 inline-block">
                {word}
              </span>
            ))}
          </h1>
          <p
            ref={subtextRef}
            className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg"
          >
            {content.hero.subtext}
          </p>
          <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#insights"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('insights')?.scrollIntoView({
                  behavior: reducedMotion ? 'auto' : 'smooth',
                })
              }}
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              {content.hero.cta}
            </a>
            <Link
              to="/demo/advanced/playbooks"
              className="rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              {content.hero.secondaryCta}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {content.hero.metrics.map((metric, index) => (
              <article key={metric.label} className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-xs text-neutral-400">{metric.label}</p>
                <p className="mt-1 text-xl font-bold text-white">
                  {metric.prefix}{displayValues[index].toLocaleString()}
                </p>
              </article>
            ))}
            <article className="col-span-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 backdrop-blur-sm">
              <p className="text-xs text-emerald-200">Top Performing Topic</p>
              <p className="mt-1 text-sm font-semibold text-emerald-100">{content.hero.topTopic}</p>
            </article>
          </div>
        </div>

        <div ref={panelRef} className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/40 shadow-2xl backdrop-blur-sm">
          <img
            src={content.hero.image.src}
            alt={content.hero.image.alt}
            loading="lazy"
            className="h-[420px] w-full object-cover"
          />
          <div className="border-t border-white/10 bg-neutral-950/70 p-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.15em] text-emerald-300">Weekly Editorial Focus</p>
            <p className="mt-1 text-sm text-neutral-200">
              Tactical playbooks and operating memos for leadership teams scaling from seed to Series B.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
