import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLocation } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ScrollProgress() {
  const progressRef = useRef(null)
  const [value, setValue] = useState(0)
  const location = useLocation()

  useEffect(() => {
    if (!progressRef.current || prefersReducedMotion()) return undefined

    setValue(0)
    gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' })

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const nextValue = Math.round(self.progress * 100)
        setValue(nextValue)
        gsap.set(progressRef.current, { scaleX: self.progress, transformOrigin: 'left center' })
      },
    })

    return () => {
      trigger.kill()
    }
  }, [location.pathname])

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[70] h-1 w-full bg-transparent">
      <div
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        ref={progressRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
      />
    </div>
  )
}
