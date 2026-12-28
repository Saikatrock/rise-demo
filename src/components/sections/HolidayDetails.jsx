import useReveal from '../../hooks/useReveal'

const benefits = [
  ['Custom design', "We design a display that fits your home's lines and your style, from classic warm white to festive color."],
  ['Full-service & hands-off', 'Design, installation, in-season maintenance, and takedown are all handled for you.'],
  ['Safe, professional install', 'No risky ladders for you. Our team installs everything safely with commercial-grade materials.'],
]

const process = [
  ['Design', 'We plan a custom display for your rooflines, walkways, and landscaping.'],
  ['Install', 'Our team installs commercial-grade lighting cleanly and securely.'],
  ['Maintain', 'If anything goes out during the season, we come back and fix it.'],
  ['Take down', 'After the holidays we remove everything and pack your display away. No work for you.'],
]

const questions = [
  ['When should I book holiday lighting?', 'Reach out early in the season to reserve your preferred installation date.'],
  ['Do you provide the lights or do I?', 'We provide commercial-grade lighting and create a custom display for your home.'],
  ['What happens if a light goes out during the season?', 'Our in-season maintenance is included. Let us know and we will come back to take care of it.'],
  ['Do you take the lights down too?', 'Yes. After the holidays, our team removes the display and handles the takedown for you.'],
]

export default function HolidayDetails() {
  const ref = useReveal()
  return <div ref={ref}>
    <section className="bg-[#0b0b0b] px-5 py-24 text-white sm:py-28">
      <header className="text-center"><p className="font-display text-lg font-extrabold uppercase">Why it matters</p><h2 className="mt-2 font-headline text-[clamp(3rem,7vw,5rem)] leading-none text-sun uppercase">The benefits</h2></header>
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 text-left md:grid-cols-3">
        {benefits.map(([title, text]) => <article key={title} data-reveal className="rounded-3xl border border-white/10 bg-white/[0.045] p-7 sm:p-8"><h3 className="font-headline text-xl text-sun uppercase">{title}</h3><p className="mt-4 leading-relaxed text-white/85">{text}</p></article>)}
      </div>
    </section>
    <section className="bg-[#f3f3f1] px-5 py-24 text-[#142234] sm:py-28">
      <header className="text-center"><p className="font-display text-lg font-extrabold uppercase">How we do it</p><h2 className="mt-2 font-headline text-[clamp(3rem,7vw,5rem)] leading-none uppercase">Our process</h2></header>
      <ol className="mx-auto mt-14 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {process.map(([title, text], i) => <li key={title} data-reveal><span className="font-headline text-6xl text-sun sm:text-7xl">0{i + 1}</span><h3 className="mt-3 font-headline text-xl uppercase">{title}</h3><p className="mt-3 leading-relaxed">{text}</p></li>)}
      </ol>
      <div className="mx-auto mt-24 max-w-4xl">
        <header className="mb-10 text-center"><p className="font-display text-lg font-extrabold uppercase">Good to know</p><h2 className="mt-1 font-headline text-6xl text-sun uppercase sm:text-7xl">FAQ</h2></header>
        <div className="divide-y divide-ink/15 border-y border-ink/15">{questions.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center gap-4 font-display text-xl font-semibold sm:text-2xl"><span className="text-sun transition-transform group-open:rotate-180">⌄</span>{question}</summary><p className="pl-9 pt-3 leading-relaxed text-ink/80">{answer}</p></details>)}</div>
      </div>
    </section>
  </div>
}
