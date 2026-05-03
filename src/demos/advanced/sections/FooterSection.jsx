import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { advancedContent as content } from '../../../data/demoContent'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function FooterSection() {
  const footerRef = useRef(null)

  useEffect(() => {
    if (!footerRef.current || prefersReducedMotion()) return undefined

    const reveal = gsap.fromTo(
      footerRef.current,
      { clipPath: 'inset(32% 0% 0% 0%)', opacity: 0.2, y: 26 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 92%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      reveal.scrollTrigger?.kill()
      reveal.kill()
    }
  }, [])

  return (
    <footer ref={footerRef} className="border-t border-neutral-200 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-sm font-semibold text-neutral-900">{content.brand}</span>
          <span className="text-xs text-neutral-400">&copy; {content.footer.copy}</span>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-4">
            {content.footer.links.map((link) => (
              <li key={link}>
                <span className="cursor-default text-xs text-neutral-400 transition-colors hover:text-neutral-900">
                  {link}
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={`mailto:${content.footer.email}`}
          className="text-xs text-neutral-400 hover:text-emerald-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1 rounded"
        >
          {content.footer.email}
        </a>
      </div>
    </footer>
  )
}
