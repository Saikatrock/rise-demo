import useReveal from '../../hooks/useReveal'
import { socials } from '../../data/content'

const posts = [
  ['Are your windows dirty?', 'August 13, 2025', 'Dirty Windows?'],
  ['Yes, we clean that.', 'August 12, 2025', 'Yes.'],
  ['Pure water window cleaning', 'May 21, 2025', 'Exterior service'],
]

export default function FollowUs() {
  const ref = useReveal(true)
  const instagram = socials.find(({ label }) => label === 'Instagram')
  return (
    <section ref={ref} className="bg-[#f5f5f2] px-5 py-24 text-center md:py-32">
      <header className="mb-12">
        <p className="font-display text-lg font-extrabold uppercase">Follow along</p>
        <h2 className="mt-2 font-headline text-[clamp(4rem,9vw,8rem)] leading-none tracking-[-0.05em] uppercase">Online<span className="text-sun">!</span></h2>
      </header>
      <div data-reveal className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-5">
        <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-pink-500 via-orange-400 to-yellow-400 p-1"><div className="grid size-full place-items-center rounded-full bg-sun font-headline text-3xl text-ink">⌂</div></div>
        <div className="text-left"><strong className="block text-lg">RISE Window Cleaning</strong><span className="text-sm text-ink/55">@the.big.rise</span></div>
        <div className="flex gap-6 text-sm"><span><b className="block">13</b>Posts</span><span><b className="block">366</b>Followers</span><span><b className="block">80</b>Following</span></div>
        <a href={instagram.href} target="_blank" rel="noreferrer" className="rounded-md bg-sun px-5 py-2.5 font-semibold text-ink hover:bg-amber-400">◎ Follow</a>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-3">
        {posts.map(([title, date, art]) => <a key={title} href={instagram.href} target="_blank" rel="noreferrer" aria-label={`View ${title} on Instagram`} className="group overflow-hidden border border-ink/10 bg-white text-left shadow-sm transition-shadow hover:shadow-xl">
          <div className="flex items-center gap-3 px-4 py-3"><span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-sun p-1"><span className="grid size-full place-items-center rounded-full bg-sun font-bold text-ink">⌂</span></span><span className="min-w-0 flex-1"><b className="block truncate text-sm">the.big.rise</b><small className="text-ink/55 uppercase">{date}</small></span><span className="text-2xl">◎</span></div>
          <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden px-5 text-center ${art === 'Dirty Windows?' ? 'bg-gradient-to-br from-white via-slate-100 to-amber-100' : art === 'Yes.' ? 'bg-gradient-to-br from-amber-100 via-orange-200 to-slate-300' : 'bg-gradient-to-br from-slate-300 via-stone-300 to-amber-200'}`}><span className="font-headline text-4xl leading-none tracking-tight text-ink uppercase sm:text-5xl">{art === 'Dirty Windows?' ? <>Are your<br/><span className="text-sun">windows dirty?</span></> : art}</span><span className="absolute bottom-4 right-4 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-ink">View on Instagram ↗</span></div>
        </a>)}
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <a href={instagram.href} target="_blank" rel="noreferrer" className="rounded-3xl bg-white px-8 py-5 font-display font-bold uppercase shadow-sm hover:-translate-y-1">◎ Instagram</a>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="rounded-3xl bg-white px-8 py-5 font-display font-bold uppercase shadow-sm hover:-translate-y-1">f Facebook</a>
        <a href="mailto:hello@example.com" className="rounded-3xl bg-white px-8 py-5 font-display font-bold uppercase shadow-sm hover:-translate-y-1">✉ Email us</a>
      </div>
    </section>
  )
}
