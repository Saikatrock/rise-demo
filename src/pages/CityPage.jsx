import Button from '../components/ui/Button'
import { services } from '../data/content'

export default function CityPage({ city = 'Broadmoor', region = 'Colorado', onBack }) {
  const fullCity = `${city}, ${region}`
  const mapQuery = encodeURIComponent(fullCity)
  return (
    <main className="bg-[#f5f5f2]">
      <header className="relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden px-5 pt-36 pb-20 text-center text-white">
        <img src="/images/window-cleaning-facade.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-6xl">
          <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Window cleaning in</p>
          <h1 className="mt-4 font-headline text-[clamp(3rem,8vw,8rem)] leading-[0.95] tracking-[-0.04em] uppercase">
            <span className="block text-sun">{city}</span>{region === 'Colorado' ? 'Colorado Springs' : region}
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-lg italic leading-relaxed sm:text-2xl">Streak-free, spot-free window cleaning for homes across {city}, backed by our 100% satisfaction guarantee.</p>
          <Button href="#contact" className="mt-10 !px-10 !py-5 font-display text-xl uppercase">Free quote</Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-24 text-center md:py-32">
        <p className="font-display text-lg font-extrabold uppercase">Your local {city} window cleaners</p>
        <h2 className="mt-3 font-headline text-4xl uppercase sm:text-6xl"><span className="text-sun">Window cleaning in {city}</span><br />done right</h2>
        <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed sm:text-xl">Brighten your home with professional window cleaning in {city}. We clean glass, screens, tracks and gutters with care, and make scheduling a one-time visit or recurring service simple.</p>
      </section>

      <section className="bg-[#0b0b0b] px-5 py-24 text-white md:py-32">
        <header className="mb-14 text-center"><p className="font-display text-lg font-extrabold uppercase">What we offer</p><h2 className="mt-2 font-headline text-5xl text-sun uppercase sm:text-7xl">Services in {city}</h2></header>
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => <article key={service.title} className="relative flex min-h-48 items-end overflow-hidden rounded-3xl p-5"><img src={service.image} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" /><h3 className="relative font-headline text-xl uppercase">{service.title}</h3></article>)}
        </div>
      </section>

      <section className="px-5 py-24 md:py-32"><header className="mb-10 text-center"><p className="font-display text-lg font-extrabold uppercase">Our {city} service area</p><h2 className="mt-2 font-headline text-5xl text-sun uppercase sm:text-7xl">On the map</h2></header><iframe title={`${fullCity} map`} src={`https://maps.google.com/maps?q=${mapQuery}&z=12&output=embed`} loading="lazy" className="mx-auto block h-64 w-full max-w-6xl rounded-2xl border-0 sm:h-[28rem] sm:rounded-3xl" /></section>

      <section className="bg-[#f5f5f2] px-5 py-24 text-center md:py-32"><p className="font-display text-lg font-extrabold uppercase">Why {city} chooses RiSE</p><h2 className="mt-2 font-headline text-5xl uppercase sm:text-7xl">The RiSE difference</h2><div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">{[['Streak-free results','Careful window cleaning for clear, bright glass.'],['Local and reliable','Convenient scheduling for homes in your area.'],['Satisfaction focused','If something is not right, let us know and we will make it right.']].map(([title, text]) => <article key={title} className="rounded-3xl bg-white p-8 text-left shadow-sm"><h3 className="font-headline text-xl text-sun uppercase">{title}</h3><p className="mt-4 leading-relaxed">{text}</p></article>)}</div></section>

      <section className="px-5 py-24"><header className="mb-10 text-center"><p className="font-display text-lg font-extrabold uppercase">{city} window cleaning</p><h2 className="mt-2 font-headline text-6xl text-sun uppercase">FAQ</h2></header><div className="mx-auto max-w-4xl divide-y divide-ink/15 border-y border-ink/15">{[`Do you offer window cleaning in ${city}?`,`How much does window cleaning cost in ${city}?`,`How often should I have my windows cleaned?`,`Are you insured and guaranteed?`].map((q) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none font-display text-xl font-bold">⌄　{q}</summary><p className="pl-9 pt-3 leading-relaxed text-ink/75">Contact us for a quote based on your property and the services you need. We will help you choose a convenient time.</p></details>)}</div></section>

      <section className="bg-[#0b0b0b] px-5 py-24 text-center text-white"><p className="font-display text-lg font-extrabold uppercase">We also serve</p><h2 className="mt-2 font-headline text-5xl text-sun uppercase sm:text-7xl">Nearby areas</h2><button onClick={onBack} className="mt-10 cursor-pointer rounded-full border border-white/25 px-8 py-4 font-display font-bold uppercase hover:bg-sun hover:text-ink">Back to service areas</button></section>
      <section id="contact" className="bg-[#0b0b0b] px-5 py-20 text-center text-white"><h2 className="font-headline text-5xl text-sun uppercase">Schedule your next clean today!</h2><Button href="mailto:hello@example.com?subject=Free%20window%20cleaning%20quote" className="mt-8 !px-10 !py-4">Free quote</Button></section>
    </main>
  )
}
