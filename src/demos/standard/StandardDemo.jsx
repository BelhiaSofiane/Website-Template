import { useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { standardContent as content } from '../../data/demoContent'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import ArchivesPage from './pages/ArchivesPage'

const navItems = [
  { label: 'Latest', to: '/demo/standard/latest' },
  { label: 'Cases', to: '/demo/standard/cases' },
  { label: 'Archives', to: '/demo/standard/archives' },
  { label: 'About', to: '/demo/standard/about' },
]

export default function StandardDemo() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/95 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-red-600" />
            <span className="text-base font-bold tracking-tight text-neutral-100">
              {content.brand}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex rounded-md border border-neutral-700 p-1.5 text-neutral-300 sm:hidden"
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
            <ul className="hidden items-center gap-0.5 sm:flex">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={[
                      'rounded-md px-2.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors',
                      'text-neutral-500 hover:text-neutral-200',
                    ].join(' ')}
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? 'rgb(38 38 38)' : 'transparent',
                      color: isActive ? 'rgb(248 113 113)' : '',
                    })}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}

              {/* Tip button */}
              <li>
                <NavLink
                  to="/demo/standard/tip"
                  className="ml-1 rounded-md border border-neutral-700 px-2.5 py-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500 transition-colors hover:border-red-600 hover:text-red-400"
                  style={({ isActive }) => ({
                    borderColor: isActive ? 'rgb(220 38 38)' : '',
                    backgroundColor: isActive ? 'rgba(220, 38, 38, 0.1)' : '',
                    color: isActive ? 'rgb(248 113 113)' : '',
                  })}
                >
                  Submit Tip
                </NavLink>
              </li>
            </ul>

            <span className="mx-2 hidden h-4 w-px bg-neutral-800 sm:block" />

            <Link
              to="/"
              className="rounded-full border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-300 hover:bg-red-900/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Portfolio
            </Link>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-neutral-800 px-4 py-3 sm:hidden">
            <ul className="space-y-1.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="block w-full rounded-md px-2 py-1.5 text-left text-xs font-medium uppercase tracking-wider text-neutral-400"
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? 'rgb(38 38 38)' : 'transparent',
                      color: isActive ? 'rgb(248 113 113)' : '',
                    })}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  to="/demo/standard/tip"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full rounded-md border border-neutral-700 px-2 py-1.5 text-left text-xs font-medium uppercase tracking-wider text-neutral-400"
                >
                  Submit Tip
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Route-based multi-page content */}
      <main>
        <Routes>
          <Route index element={<Navigate to="latest" replace />} />
          <Route path="latest" element={<HomePage />} />
          <Route path="cases" element={<ServicesPage />} />
          <Route path="archives" element={<ArchivesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="tip" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <span className="text-xs text-neutral-600">&copy; {content.footer.copy}</span>
          <nav aria-label="Footer links">
            <ul className="flex items-center gap-4">
              {content.footer.links.map((link) => (
                <li key={link}>
                  <span className="cursor-default text-xs text-neutral-600 transition-colors hover:text-neutral-300">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={`mailto:${content.footer.email}`}
            className="text-xs text-neutral-600 hover:text-red-400 transition-colors"
          >
            {content.footer.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
