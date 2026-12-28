import useReveal from '../../hooks/useReveal'
import { brand } from '../../data/content'

export default function WhatToExpect() {
  const ref = useReveal(true)
  return (
    <section ref={ref} id="expect" className="scroll-mt-24 bg-[#f5f5f2] px-4 pt-24 pb-20 sm:px-5 md:py-32">
      <header className="mx-auto mb-14 max-w-6xl text-center md:mb-20">
        <p data-reveal className="font-display text-sm font-extrabold tracking-[0.12em] uppercase sm:text-lg">Colorado · Arkansas · Missouri</p>
        <h2 data-reveal className="home-intro-heading mt-6 px-2 font-headline text-[clamp(2.5rem,12vw,8rem)] leading-[0.9] tracking-[-0.06em] text-black uppercase sm:px-0">
          Enhance Your<br />Home<span className="text-sun">.</span>
        </h2>
      </header>
      <div className="mx-auto mb-14 max-w-5xl space-y-6 text-center text-lg leading-relaxed text-ink/85 sm:text-xl md:mb-20 md:text-2xl">
        <p data-reveal><strong>Rise Window Cleaning</strong> helps homeowners and business owners enhance their home today with professional, streak-free window cleaning across Colorado, Arkansas, and Missouri. From crystal-clear glass and spotless screens to clean window tracks and free-flowing gutters, our trained, fully insured technicians treat every property with the care it deserves. We proudly serve Colorado Springs, Denver, Kansas City, Springfield, Jonesboro, and dozens of surrounding communities.</p>
        <p data-reveal>Clean windows do more than look good. They brighten your rooms, protect your glass from hard-water damage, and add real pride to your property. Whether you need a one-time exterior window cleaning or a recurring membership plan, we make scheduling simple and stress-free. Every visit is backed by our 100% satisfaction guarantee, so if you're not completely thrilled, we'll make it right. Ready to see the difference? Request your free quote today.</p>
      </div>
      <header className="mb-10 text-center">
        <p data-reveal className="font-display text-lg font-extrabold uppercase">What To</p>
        <h3 data-reveal className="mt-1 font-headline text-[clamp(3rem,7vw,6rem)] leading-[0.92] tracking-[-0.045em] uppercase">Expect<span className="text-sun">.</span></h3>
      </header>
      <div data-reveal className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_56px_-14px_rgba(11,32,56,0.42),0_10px_24px_-12px_rgba(0,0,0,0.24)]">
        <video
          src="/video/window-cleaning-hero.mp4"
          controls
          playsInline
          preload="metadata"
          aria-label={`${brand.name} window cleaning video`}
          className="aspect-video w-full object-cover"
        />
        <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-3 rounded-full bg-ink/75 px-4 py-2 text-white backdrop-blur sm:top-7 sm:left-7">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-sun font-display text-xl font-black text-ink" aria-hidden="true">⌂</span>
          <span className="text-left leading-tight"><strong className="block font-display text-sm sm:text-base">Your {brand.name} service</strong><span className="text-xs text-white/80">Window cleaning</span></span>
        </div>
      </div>
    </section>
  )
}
