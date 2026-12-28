import useReveal from '../../hooks/useReveal'

export default function HolidayIntro() {
  const ref = useReveal()
  return (
    <section ref={ref} className="bg-[#f3f3f1] px-5 py-24 text-center text-[#142234] sm:py-28">
      <div className="mx-auto max-w-5xl">
        <p data-reveal className="text-lg tracking-wide text-[#929292] uppercase sm:text-2xl">Professional holiday lighting</p>
        <h2 data-reveal className="mt-3 font-headline text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] uppercase"><span className="text-sun">Holiday lighting</span><br />Done right</h2>
        <div data-reveal className="mx-auto mt-7 max-w-4xl space-y-6 text-lg leading-[1.75] sm:text-xl">
          <p>The magic of holiday lights without the cold, the ladders, or the tangled mess. Rise Window Cleaning designs, installs, maintains, and removes professional holiday lighting so your home shines all season long, and you never have to climb a single rung.</p>
          <p>We use quality commercial-grade lights and clean, custom-fit installations on your rooflines, walkways, and landscaping. Serving Colorado Springs and homeowners across Colorado, Arkansas, and Missouri, we make your home the brightest on the block.</p>
          <p>Spots book up fast each season, so reach out early to reserve your installation.</p>
        </div>
      </div>
    </section>
  )
}
