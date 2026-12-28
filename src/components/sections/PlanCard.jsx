import Button from '../ui/Button'

export default function PlanCard({ name, off, visits, popular }) {
  return (
    <article data-reveal className="membership-card h-full overflow-hidden rounded-[2rem] text-center text-ink shadow-[0_18px_42px_-22px_rgba(255,182,39,0.55)]">
      <div className="flex h-48 flex-col items-center justify-center bg-gradient-to-b from-[#ffc45c] to-[#f99c19] px-4 py-7">
        <p className="whitespace-nowrap font-headline text-4xl tracking-tight sm:text-5xl">
          $<span data-count={off}>{off}</span> OFF
        </p>
        <h3 className="mt-2 font-display text-xl font-extrabold text-white uppercase sm:text-2xl">{name}</h3>
        <p className="mt-4 text-sm font-semibold italic tracking-wide">PER CLEAN</p>
        <span className="sr-only">{visits} visits a year</span>
      </div>
      <div className="bg-white px-6 py-6 sm:px-8">
        <Button href="#contact" className="w-full !px-5 !py-3.5 font-display text-lg font-extrabold uppercase">Free quote</Button>
      </div>
    </article>
  )
}
