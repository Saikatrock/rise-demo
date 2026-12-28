import useReveal from '../../hooks/useReveal'
import { services } from '../../data/content'
import ServiceCard from './ServiceCard'

export default function Services({ onServiceSelect }) {
  const ref = useReveal(true)
  return (
    <section ref={ref} id="services" className="bg-[#0b0b0b] px-5 py-24 text-white md:py-32">
      <header className="mb-16 text-center">
        <p className="font-display text-lg font-extrabold uppercase">Our</p>
        <h2 className="mt-2 font-headline text-[clamp(2.5rem,11vw,3.5rem)] leading-[0.92] tracking-[-0.04em] text-sun uppercase sm:text-[clamp(3.5rem,8vw,7.5rem)]">Services</h2>
      </header>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} onSelect={() => onServiceSelect?.(service)} />
        ))}
      </div>
    </section>
  )
}
