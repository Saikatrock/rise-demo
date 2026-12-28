const offices = [
  { title: 'Main office, Colorado', map: 'Colorado Springs, Colorado', email: 'info@thebigrise.com', phone: '(719) 247-1282' },
  { title: 'Missouri office', map: 'Springfield, Missouri', email: 'alcunlimited10@gmail.com', phone: '(573) 944-1124' },
  { title: 'Arkansas office', map: 'Jonesboro, Arkansas', email: 'jaceosborn@gmail.com', phone: '(573) 238-5050' },
]
const hours = [['Monday','7AM–10PM'],['Tuesday','7AM–10PM'],['Wednesday','7AM–10PM'],['Thursday','7AM–10PM'],['Friday','7AM–10PM'],['Saturday','7AM–10PM'],['Sunday','Closed']]

export default function ContactPage() {
  return <main className="bg-[#0b0b0b] px-5 pb-24 pt-36 text-white">
    <header className="mx-auto min-h-[45svh] max-w-5xl text-center"><p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Get all the info you need</p><h1 className="mt-3 font-headline text-[clamp(3.5rem,9vw,8rem)] leading-none uppercase"><span className="text-sun">Business</span> Info</h1><p className="mx-auto mt-7 max-w-3xl text-xl italic leading-relaxed">Reach the right team for your area: hours, phone, and email for every Rise office.</p></header>
    <div className="mx-auto grid max-w-6xl gap-5 sm:gap-7 lg:grid-cols-3">{offices.map((office)=><article key={office.title} className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#151515]"><iframe title={`${office.title} map`} src={`https://www.google.com/maps?output=embed&q=${encodeURIComponent(office.map)}&z=10`} loading="lazy" className="block h-64 w-full min-w-0 border-0 bg-[#1A1A1A]"/><div className="p-5 sm:p-7"><h2 className="font-headline text-xl text-sun uppercase">{office.title}</h2><a href={`mailto:${office.email}`} className="mt-5 block">✉　{office.email}</a><a href={`tel:${office.phone.replace(/[^+\d]/g,'')}`} className="mt-3 block">☎　{office.phone}</a><div className="my-6 border-t border-white/10"/>{hours.map(([day,time])=><div key={day} className="flex justify-between py-1.5"><span className="font-semibold">{day}</span><span className={time==='Closed'?'text-white/50':''}>{time}</span></div>)}</div></article>)}</div>
  </main>
}
