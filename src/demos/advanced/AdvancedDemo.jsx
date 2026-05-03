import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { advancedContent as content } from '../../data/demoContent'
import FooterSection from './sections/FooterSection'
import InsightsPage from './pages/InsightsPage'
import PlaybooksPage from './pages/PlaybooksPage'
import PricingPage from './pages/PricingPage'
import AboutPage from './pages/AboutPage'
import ScrollProgress from './components/ScrollProgress'

const navItems = [
  { label: 'Insights', to: '/demo/advanced/insights' },
  { label: 'Playbooks', to: '/demo/advanced/playbooks' },
  { label: 'Pricing', to: '/demo/advanced/pricing' },
  { label: 'About', to: '/demo/advanced/about' },
]

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function AdvancedDemo() {
  const [menuOpen, setMenuOpen] = useState(false)
  const indicatorRef = useRef(null)
  const navListRef = useRef(null)
  const linkRefs = useRef({})
  const location = useLocation()


  useEffect(() => {
    const activeLink = linkRefs.current[location.pathname]
    const listEl = navListRef.current
    const indicator = indicatorRef.current

    if (!activeLink || !listEl || !indicator) return undefined

    const listRect = listEl.getBoundingClientRect()
    const linkRect = activeLink.getBoundingClientRect()
    const left = linkRect.left - listRect.left
    const width = linkRect.width

    if (prefersReducedMotion()) {
      gsap.set(indicator, { x: left, width })
    } else {
      gsap.to(indicator, {
        x: left,
        width,
        duration: 0.32,
        ease: 'power2.out',
      })
    }

    const onResize = () => {
      const updatedListRect = listEl.getBoundingClientRect()
      const updatedLinkRect = activeLink.getBoundingClientRect()
      gsap.set(indicator, {
        x: updatedLinkRect.left - updatedListRect.left,
        width: updatedLinkRect.width,
      })
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <ScrollProgress />
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6"
        >
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-base font-bold tracking-tight text-neutral-900">
              {content.brand}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex rounded-md border border-neutral-300 p-1.5 text-neutral-700 sm:hidden"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <ul ref={navListRef} className="relative hidden items-center gap-1 sm:flex">
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-emerald-500"
              />
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    ref={(el) => {
                      if (el) linkRefs.current[item.to] = el
                    }}
                    className="rounded-md px-2.5 py-1.5 text-sm font-medium text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? 'rgb(236 253 245)' : 'transparent',
                      color: isActive ? 'rgb(5 150 105)' : '',
                    })}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <span className="mx-2 hidden h-4 w-px bg-neutral-200 sm:block" />

            <Link
              to="/"
              className="rounded-full border border-emerald-300/60 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              Back to Portfolio
            </Link>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-neutral-200 px-4 py-3 sm:hidden">
            <ul className="space-y-1.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="block rounded-md px-2 py-1.5 text-sm text-neutral-600 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Route-based multi-page content */}
      <main
        id="main-content"
        key={location.pathname}
        className="animate-fade-in"
      >
        <Routes location={location}>
          <Route index element={<Navigate to="insights" replace />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="playbooks" element={<PlaybooksPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<AboutPage />} />
        </Routes>
      </main>

      <FooterSection />
    </div>
  )
}
