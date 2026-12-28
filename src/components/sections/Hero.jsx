import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reducedMotion } from '../../lib/gsap'
import Button from '../ui/Button'
import ScreenLoader from '../ui/ScreenLoader'

export default function Hero({ play }) {
  const root = useRef(null)
  const [mediaReady, setMediaReady] = useState(false)
  const [minimumTimePassed, setMinimumTimePassed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumTimePassed(true), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  useGSAP(
    () => {
      if (!play || reducedMotion()) return
      gsap
        .timeline()
        .from('[data-word]', { yPercent: 110, stagger: 0.08, duration: 0.8, ease: 'power4.out' })
        .from('[data-fade]', { y: 20, autoAlpha: 0, stagger: 0.12 }, '-=0.4')
      gsap.to('[data-art]', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root, dependencies: [play], revertOnUpdate: true },
  )

  return (
    <header ref={root} id="top" className="relative flex min-h-svh w-full min-w-0 flex-col items-center justify-center overflow-hidden bg-ink px-5 pt-32 pb-16 text-center text-white">
      <div data-art className="absolute inset-0 h-full w-full">
        <video
          src="/video/window-cleaning-hero.mp4"
          poster="/images/window-cleaning-facade.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setMediaReady(true)}
          onCanPlay={() => setMediaReady(true)}
          onError={() => setMediaReady(true)}
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </div>
      {play && (!mediaReady || !minimumTimePassed) && <ScreenLoader label="Loading home page picture" />}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/45" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-foam via-foam/55 to-transparent sm:h-64" />
      <div className="relative z-10 w-full min-w-0">
        <h1 className="mx-auto w-full max-w-6xl break-words font-headline text-[clamp(2.5rem,10vw,6rem)] leading-[0.9] font-black uppercase md:text-8xl">
          <span className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom"><span data-word className="inline-block">Enhance your</span></span>
          <br />
          <span className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom"><span data-word className="inline-block">Home today</span></span>
        </h1>
        <p data-fade className="mx-auto mt-8 w-full max-w-2xl px-1 text-lg leading-relaxed sm:text-2xl">
          If your house isn't the best ever, that's okay. We're going to make it look better than you've ever seen it... I pinky promise.
        </p>
        <div data-fade className="mt-6">
          <Button onClick={() => window.dispatchEvent(new Event('open-quote'))} className="!px-12 !py-3 font-display text-xl font-extrabold uppercase">Let's do it</Button>
        </div>
      </div>
    </header>
  )
}
