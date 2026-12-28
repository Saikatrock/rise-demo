import { brand, services } from '../../data/content'

const footerServices = [...services.map((service) => ({ label: service.title, service })), { label: 'Holiday Lighting', service: null }]

export default function Footer({ onServiceSelect, onCitySelect, onLocations, onHome, onLogoClick, onHolidayLights }) {
  return (
    <footer className="bg-[#0b0b0b] px-6 py-16 text-white md:px-10 md:py-20">
      <section className="mx-auto mb-20 max-w-3xl text-center">
        <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Schedule your next clean</p>
        <h2 className="mt-2 font-headline text-[clamp(5rem,10vw,9rem)] leading-none tracking-[-0.05em] uppercase"><span className="text-sun">Today</span><span>!</span></h2>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed">We are so confident in the work we do, that if you aren’t 100% satisfied, we will refund you every single penny... sound fair enough?</p>
        <button onClick={() => window.dispatchEvent(new Event('open-quote'))} className="mt-10 inline-flex cursor-pointer rounded-full bg-sun px-12 py-3 font-display text-2xl font-extrabold text-ink uppercase shadow-lg">Free quote</button>
      </section>
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.1fr_0.8fr] lg:gap-10">
        <div>
          <button type="button" onClick={onLogoClick} className="font-display text-4xl font-extrabold">🟠 RiSE</button>
          <div className="mt-6 flex gap-3 text-sun"><a aria-label="Email" href={`mailto:${brand.email}`} className="grid size-12 place-items-center rounded-full bg-white/10">✉</a><a aria-label="Instagram" href="https://www.instagram.com/the.big.rise" className="grid size-12 place-items-center rounded-full bg-white/10">◎</a><a aria-label="Facebook" href="https://www.facebook.com/" className="grid size-12 place-items-center rounded-full bg-white/10">f</a></div>
          <h2 className="mt-7 font-display font-extrabold uppercase">Contact us</h2>
          <a href={`mailto:${brand.email}`} className="mt-3 block text-sun">✉　info@thebigrise.com</a>
          <a href="tel:+17192471282" className="mt-3 block">☎　(719) 247-1282</a>
        </div>
        <div><h2 className="font-display font-extrabold uppercase">Company</h2><ul className="mt-5 space-y-3 text-white/85"><li><a href="mailto:info@thebigrise.com">Contact</a></li><li><a href="#about">About Us</a></li><li><a href="#blog">Blog</a></li><li><a href="#reviews">Reviews</a></li><li><a href="#plans">Pricing</a></li><li><a href="mailto:info@thebigrise.com?subject=Partnerships">Partnerships</a></li><li><a href="mailto:info@thebigrise.com?subject=Business%20Info">Business Info</a></li></ul></div>
        <div><h2 className="font-display font-extrabold uppercase">Services</h2><ul className="mt-5 space-y-3 text-white/85">{footerServices.map(({ label, service }) => <li key={label}><button type="button" onClick={() => service ? onServiceSelect?.(service) : onHolidayLights?.()} className="cursor-pointer text-left hover:text-sun">{label}</button></li>)}</ul></div>
        <div><h2 className="font-display font-extrabold uppercase">Locations</h2><ul className="mt-5 space-y-3 text-white/85"><li><button onClick={() => onLocations?.()} className="cursor-pointer hover:text-sun">Colorado</button></li><li><button onClick={() => onLocations?.()} className="cursor-pointer hover:text-sun">Arkansas</button></li><li><button onClick={() => onLocations?.()} className="cursor-pointer hover:text-sun">Missouri</button></li><li><button onClick={() => onLocations?.()} className="cursor-pointer hover:text-sun">Kansas City</button></li><li><button onClick={() => onLocations?.()} className="cursor-pointer hover:text-sun">All Service Areas</button></li></ul></div>
      </div>
      <div className="mx-auto mt-16 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/55"><p>© {new Date().getFullYear()} Rise Window Cleaning. All rights reserved.</p><p className="font-display italic">Powered by AMPLIFY</p></div>
    </footer>
  )
}
