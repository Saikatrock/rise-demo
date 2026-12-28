import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../../lib/gsap'
import Button from '../ui/Button'

export default function HolidayHero({ play }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (!play || reducedMotion()) return
      gsap.from('[data-fade]', { y: 30, autoAlpha: 0, stagger: 0.15 })
    },
    { scope: root, dependencies: [play], revertOnUpdate: true },
  )

  return (
    <header ref={root} id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#10264a] bg-cover bg-center text-center text-white" style={{ backgroundImage: "url('/images/holiday-lights-hero.png')" }}>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
      <div className="relative z-10 px-5 py-32">
        <h1 data-fade className="font-display text-5xl font-extrabold md:text-8xl">Light up the season</h1>
        <p data-fade className="mx-auto mt-4 max-w-2xl text-lg sm:text-xl">We design, install, maintain and take down your holiday lights.</p>
        <div data-fade className="mt-6">
          <Button onClick={() => window.dispatchEvent(new Event('open-quote'))}>Free quote</Button>
        </div>
      </div>
    </header>
  )
}
