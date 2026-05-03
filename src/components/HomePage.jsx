import { Link } from 'react-router-dom'
import ProofSection from './ProofSection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <span className="text-sm font-semibold tracking-[0.2em] text-emerald-300">
            SOFIANE BELHIA STUDIO
          </span>
          <div className="flex items-center gap-3">
            <a
              href="#proof-of-work"
              className="rounded-md px-3 py-1.5 text-sm text-neutral-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Work
            </a>
            <a
              href="#about"
              className="rounded-md px-3 py-1.5 text-sm text-neutral-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              About
            </a>
            <a
              href="#contact"
              className="rounded-full border border-emerald-300/40 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-200 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="px-4 pb-20 pt-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              React + Tailwind + GSAP
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Product-grade frontend that looks premium and performs under pressure.
            </h1>
            <p className="mt-5 max-w-2xl text-base text-neutral-300 sm:text-lg">
              I design and build conversion-focused interfaces for startups, agencies, and
              product teams. From lean landing pages to animated web apps, every build is
              responsive, fast, and accessible.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proof-of-work"
                className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                View My Work
              </a>
              <a
                href="#about"
                className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                How I Work
              </a>
            </div>
          </div>
        </section>

        <ProofSection />

        <section id="about" className="border-t border-white/10 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">How I Build</h2>
            <div className="lg:col-span-2">
              <p className="text-neutral-300">
                Every project starts with clarity on conversion goals and audience behavior.
                I then design clean UI systems, build reusable React components, and harden
                performance and accessibility before launch.
              </p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                <li className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-emerald-200">Fast Delivery</p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Structured workflow with clear milestones and handoff.
                  </p>
                </li>
                <li className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-emerald-200">Scalable Code</p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Component-driven architecture that grows with your product.
                  </p>
                </li>
                <li className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-emerald-200">Accessibility First</p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Keyboard support, focus states, and semantic structure built in.
                  </p>
                </li>
                <li className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-emerald-200">Performance Focus</p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Lean interfaces with smooth interactions and optimized assets.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-neutral-400 sm:flex-row">
          <span>© 2026 Sofiane Belhia Studio</span>
          <div className="flex items-center gap-4">
            <a
              href="mailto:Sofianemekkibelhia@gmail.com"
              className="hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded"
            >
              Sofianemekkibelhia@gmail.com
            </a>
            <Link
              to="/demo/advanced"
              className="hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded"
            >
              See Premium Demo
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
