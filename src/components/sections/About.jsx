export default function About() {
  return (
    <main className="w-full min-w-0 bg-[#0b0b0b] text-white">
      <header className="mx-auto flex min-h-[47svh] w-full min-w-0 max-w-6xl flex-col items-center justify-start px-5 pt-[110px] text-center">
        <p className="font-display text-xl font-extrabold tracking-wide uppercase sm:text-2xl">Hear more</p>
        <h1 className="mt-2 w-full break-words font-headline text-[clamp(4rem,9vw,8rem)] leading-[0.92] tracking-[-0.045em] uppercase">
          <span className="text-sun">About</span> Us
        </h1>
      </header>
      <section className="mx-auto grid w-full min-w-0 max-w-[1394px] items-center gap-10 px-5 pb-24 md:grid-cols-[1.08fr_1fr] md:gap-10 xl:gap-28 2xl:w-[calc(100%-400px)]">
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold tracking-wide uppercase sm:text-2xl">Our commitment to</p>
          <h2 className="mb-6 mt-1 font-headline text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.04em] text-sun uppercase">Excellence</h2>
          <div className="space-y-5 text-lg leading-relaxed text-white/90 sm:text-xl">
            <p>Rise Window Cleaning was built on the belief that details matter. From spotless glass and clean tracks to properly maintained screens and gutters, our team takes the time to ensure every service is completed with precision.</p>
            <p>We use safe, professional techniques and industry-grade equipment to deliver streak-free results that last. Whether we're providing residential window cleaning, commercial window cleaning, track cleaning, screen repair, gutter cleaning, or holiday lighting, our goal remains the same: exceptional quality without compromise.</p>
          </div>
        </div>
        <div className="aspect-[3/2] w-full max-w-[610px] justify-self-end overflow-hidden rounded-3xl shadow-xl">
          <img src="/images/about-commitment.jpg" alt="A Rise technician cleaning the exterior windows of a home" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </section>
      <section className="w-full bg-[#f5f5f2] px-5 py-20 text-ink sm:py-24">
        <div className="mx-auto grid w-full max-w-[1394px] items-center gap-10 md:grid-cols-2 md:gap-14 xl:gap-24 2xl:w-[calc(100%-400px)]">
          <div className="aspect-[3/2] w-full overflow-hidden rounded-3xl shadow-xl">
            <img src="/images/about-customer-experience.png" alt="A Rise technician cleaning an interior window" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold tracking-wide text-ink/55 uppercase sm:text-2xl">A better customer</p>
            <h2 className="mb-6 mt-1 font-headline text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.04em] text-sun uppercase">Experience</h2>
            <p className="text-lg leading-relaxed sm:text-xl">What truly sets Rise apart is our focus on service. We prioritize:</p>
            <ul className="my-6 space-y-3 text-lg sm:text-xl">
              {['Clear communication', 'On-time arrivals', 'Respect for your property', 'Honest, transparent pricing', 'Professional, friendly technicians'].map((item) => (
                <li key={item} className="flex items-center gap-4">
                  <span aria-hidden="true" className="font-display text-3xl font-bold leading-none text-sun">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg leading-relaxed sm:text-xl">From your first contact to the final walkthrough, we aim to make the process simple, smooth, and stress-free. We treat every home and business as if it were our own.</p>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#0b0b0b] px-5 py-20 text-white sm:py-24">
        <div className="mx-auto grid w-full max-w-[1394px] items-center gap-10 md:grid-cols-[1.08fr_1fr] md:gap-10 xl:gap-28 2xl:w-[calc(100%-400px)]">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold tracking-wide uppercase sm:text-2xl">Built on</p>
            <h2 className="mb-6 mt-1 font-headline text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.04em] text-sun uppercase">Trust</h2>
            <div className="space-y-5 text-lg leading-relaxed text-white/90 sm:text-xl">
              <p>We don't just aim to clean your windows once. We strive to become your trusted maintenance partner for years to come. Our team understands that consistency, reliability, and attention to detail are what build lasting relationships.</p>
              <p>Our mission is not just to clean windows. It's to help homeowners and business owners feel confident, proud, and well taken care of.</p>
            </div>
          </div>
          <div className="aspect-[3/2] w-full max-w-[610px] justify-self-end overflow-hidden rounded-3xl shadow-xl">
            <img src="/images/about-trust.png" alt="A technician carefully squeegeeing an exterior window" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>
    </main>
  )
}
