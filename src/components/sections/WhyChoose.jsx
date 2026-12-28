const benefits = [
  ['Streak-free results', 'Professional tools and careful detailing leave your panes clear and bright.'],
  ['Local and reliable', 'Convenient scheduling and dependable service for homes in our communities.'],
  ['Satisfaction focused', 'If something is not right, tell us and we will work to make it right.'],
]

export default function WhyChoose() {
  return (
    <section className="bg-[#f5f5f2] px-5 py-24 text-center md:py-32">
      <p className="font-display text-lg font-extrabold uppercase">Why choose RiSE</p>
      <h2 className="mt-2 font-headline text-[clamp(3rem,7vw,6rem)] leading-none tracking-[-0.04em] uppercase">The RiSE Difference</h2>
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 text-left md:grid-cols-3">
        {benefits.map(([title, text]) => (
          <article key={title} className="rounded-3xl bg-white p-7 shadow-sm sm:p-8">
            <h3 className="font-headline text-xl text-sun uppercase">{title}</h3>
            <p className="mt-4 leading-relaxed text-ink/80">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
