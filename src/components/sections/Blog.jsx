const posts = [
  {
    date: 'December 21, 2026',
    title: 'Why clean gutters in spring after Colorado snow?',
    excerpt: 'Why Colorado Springs gutters should be cleaned in spring after snow and before spring rain, what winter leaves behind, and what a cleaning includes.',
    paragraphs: [
      'Gutters should be cleaned in spring after Colorado snow because winter leaves debris, grit and leftover fall material sitting in the gutters, and spring rain needs them clear to drain. Most homes need gutter cleaning at least twice a year, in spring and fall. Clearing every gutter run and flushing the downspouts helps rain and snowmelt drain exactly where they should, instead of spilling over the edge.',
      'Here is why spring matters for your gutters and what a cleaning includes.',
    ],
    sections: [
      { heading: 'What does winter leave in your gutters?', text: "Colorado's mix of heavy snow, spring rain and falling leaves makes regular gutter cleaning essential. By the end of winter, gutters can hold:", bullets: ['Leftover leaves from the fall that were never cleared.', 'Twigs and sticks broken off by wind and snow.', 'Grit and debris washed down from the roof.', 'Pine needles and other tree debris near wooded lots.'], after: 'That material sits under snow and ice through the winter. When the snow melts, it can block the path to your downspouts and keep water from draining away from your home.' },
      { heading: 'Why clear gutters before spring rain?', text: 'A clear gutter system directs rain and snowmelt away from siding, walkways and the foundation. When a gutter is packed with debris, water can spill over the edge or pool where it should not. A spring cleaning gets the system ready for the wet months ahead.' },
      { heading: 'What does a gutter cleaning include?', text: 'A thorough service clears debris from each gutter run, checks that water can move toward the downspouts, and flushes the downspouts when needed. The crew bags and hauls away the debris so your yard is left tidy.' },
    ],
    faqs: [
      ['How often should gutters be cleaned?', 'Most homes need gutter cleaning at least twice a year, in spring and fall. Homes with lots of surrounding trees may need it more often.'],
      ['Do you haul away the debris?', 'Always. We bag and haul away all debris and leave your property clean.'],
      ['Can you clean gutters on a two-story home?', 'Yes. Our team has the equipment and training to safely service multi-story homes.'],
      ['Which areas do you serve?', 'We serve Colorado Springs and surrounding communities, along with areas in Arkansas and Missouri.'],
    ],
  },
  {
    date: 'December 14, 2026',
    title: 'Should you clean solar panels after dry weather?',
    excerpt: 'Why solar panels in Colorado Springs collect dust during dry, windy stretches, how buildup affects output, and how panels are cleaned safely.',
    paragraphs: ['Dry, windy weather can leave a film of dust and pollen on solar panels. Over time, that buildup can limit the sunlight reaching the panel surface and make an otherwise clear array look dull.', 'A careful cleaning uses the right tools and a gentle process designed for solar glass.'],
    sections: [{ heading: 'How does dust build up on solar panels?', text: 'Colorado Springs sees dry stretches, wind and seasonal pollen. Rain can rinse away some surface dust, but it may not remove stuck-on grime or deposits along panel edges.' }, { heading: 'How are panels cleaned safely?', text: 'Solar panels should be cleaned with equipment and methods made for the surface. Avoid abrasive brushes and harsh chemicals; a trained technician can assess access and clean the panels with care.' }],
    faqs: [['How often should solar panels be cleaned?', 'It depends on local dust, pollen, nearby trees and weather. An inspection can help determine whether cleaning is needed.'], ['Can I use household cleaners?', 'Use only products and methods recommended for your panel type. Abrasive tools and harsh chemicals can damage the surface.']],
  },
]

function ArticlePage({ post, onBack, onQuote }) {
  return <>
    <header className="bg-[#0b0b0b] px-5 pb-12 pt-28 text-center text-white sm:pb-14 sm:pt-32">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm font-bold uppercase tracking-wide"><button onClick={onBack} className="cursor-pointer text-sun hover:text-white">Home</button><span className="px-3 text-white/50">/</span><button onClick={onBack} className="cursor-pointer hover:text-sun">Blog</button><span className="px-3 text-white/50">/</span><span className="text-white/75">{post.title}</span></nav>
      <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Rise Window Cleaning</p>
      <h1 className="mx-auto mt-2 max-w-5xl font-headline text-4xl leading-[0.98] text-sun uppercase sm:text-6xl md:text-7xl">{post.title}</h1>
    </header>
    <main className="bg-[#f3f3f1] px-5 py-16 text-[#142234] sm:py-20">
      <article className="mx-auto max-w-5xl text-lg leading-[1.8] sm:text-xl">
        <p className="mb-6 uppercase tracking-wide">{post.date}</p>
        {post.paragraphs.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
        {post.sections.map((section) => <section key={section.heading} className="mt-7">
          <h2 className="mb-3 font-headline text-3xl leading-tight text-sun uppercase sm:text-4xl">{section.heading}</h2>
          <p>{section.text}</p>
          {section.bullets && <ul className="my-5 list-disc space-y-2 pl-6">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.after && <p className="mt-5">{section.after}</p>}
        </section>)}
        <section className="mt-10">
          <h2 className="mb-5 font-headline text-3xl text-sun uppercase sm:text-4xl">Frequently asked questions</h2>
          {post.faqs.map(([question, answer]) => <div key={question} className="mb-6"><h3 className="mb-2 font-headline text-2xl uppercase">{question}</h3><p>{answer}</p></div>)}
        </section>
        <section className="mt-10 pb-4">
          <h2 className="font-headline text-4xl text-sun uppercase sm:text-5xl">Get a free quote</h2>
          <p className="mt-4">Tell us about your gutters on our <button onClick={onQuote} className="cursor-pointer font-bold underline decoration-sun decoration-2 underline-offset-4">free quote</button> form. We usually reply within one business day.</p>
          <p className="mt-5">Learn more about our <span className="font-bold underline decoration-sun decoration-2 underline-offset-4">gutter cleaning</span>.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><button onClick={onQuote} className="rounded-full bg-sun px-10 py-4 font-display text-xl font-extrabold text-black uppercase shadow-lg">Free quote</button><a href="tel:+17192471282" className="rounded-full bg-black px-10 py-4 font-display text-xl font-extrabold text-white uppercase">Call (719) 247-1282</a></div>
        </section>
      </article>
    </main>
  </>
}

export default function Blog({ post, onOpenPost, onBack, onQuote }) {
  if (post) return <ArticlePage post={post} onBack={onBack} onQuote={onQuote} />
  return <>
    <header className="bg-[#0b0b0b] px-5 pb-12 pt-28 text-center text-white sm:pb-14 sm:pt-32">
      <p className="mb-3 text-sm font-bold uppercase tracking-wide"><button onClick={onBack} className="cursor-pointer text-sun">Home</button><span className="px-3 text-white/50">/</span>Blog</p>
      <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">From the Rise team</p>
      <h1 className="mt-2 font-headline text-6xl leading-none text-sun uppercase sm:text-8xl">Blog</h1>
    </header>
    <main className="bg-[#f3f3f1] px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl space-y-5">{posts.map((item) => <button key={item.title} onClick={() => onOpenPost(item)} className="block w-full cursor-pointer rounded-[28px] bg-white p-7 text-left shadow-[0_18px_40px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-xl sm:p-9">
        <span className="text-lg uppercase tracking-wide">{item.date}</span><h2 className="mt-1 font-headline text-2xl leading-tight text-black uppercase sm:text-4xl">{item.title}</h2><p className="mt-3 text-lg leading-relaxed text-[#142234] sm:text-xl">{item.excerpt}</p>
      </button>)}</div>
    </main>
  </>
}
