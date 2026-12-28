import useReveal from '../../hooks/useReveal'
import { gsap, useGSAP, reducedMotion } from '../../lib/gsap'
import { brand, plans } from '../../data/content'
import PlanCard from './PlanCard'

export default function Memberships() {
  const ref = useReveal(true)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.utils.toArray('[data-count]', ref.current).forEach((el) => {
        gsap.from(el, {
          textContent: 0,
          snap: { textContent: 1 },
          duration: 1.5,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="plans" className="bg-[#0b0b0b] px-5 py-24 text-white">
      <header className="mb-16 text-center">
        <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Save big with our {brand.name}</p>
        <h2 className="mt-2 font-headline text-[clamp(2.5rem,11vw,3.25rem)] leading-[0.92] tracking-[-0.045em] text-sun uppercase sm:text-[clamp(3.25rem,8vw,7rem)]">Memberships</h2>
      </header>
      <div className="mx-auto grid max-w-5xl items-stretch gap-6 md:auto-rows-fr md:grid-cols-3 md:gap-8">
        {plans.map((plan) => (
          <PlanCard key={plan.name} {...plan} />
        ))}
      </div>
    </section>
  )
}
