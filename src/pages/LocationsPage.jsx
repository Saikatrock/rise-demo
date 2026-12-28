const groups = [
  ['Colorado', [
    ['El Paso County', ['Colorado Springs', 'Falcon', 'Fountain', 'Manitou Springs', 'Monument', 'Palmer Lake', 'Security-Widefield']],
    ['Colorado Springs Areas', ['Broadmoor', 'Cheyenne Canyon', 'Old Colorado City', 'Briargate', 'Powers Corridor', 'Stetson Hills', 'Wolf Ranch', 'Rockrimmon', 'Northgate']],
    ['Teller County', ['Woodland Park', 'Cripple Creek', 'Victor', 'Divide', 'Florissant', 'Green Mountain Falls']],
    ['Douglas County', ['Castle Rock', 'Highlands Ranch', 'Parker', 'Lone Tree', 'Castle Pines', 'Roxborough Park', 'Larkspur']],
    ['Arapahoe County', ['Aurora', 'Centennial', 'Littleton', 'Englewood', 'Greenwood Village', 'Glendale', 'Sheridan']],
    ['Jefferson County', ['Lakewood', 'Arvada', 'Golden', 'Wheat Ridge', 'Evergreen', 'Conifer', 'Morrison']],
  ]],
  ['Arkansas', [
    ['Greene County', ['Paragould', 'Marmaduke', 'Oak Grove Heights', 'Delaplaine', 'Lafe']],
    ['Lawrence County', ['Walnut Ridge', 'Hoxie', 'Imboden', 'Black Rock', 'Portia']],
    ['Craighead County', ['Jonesboro', 'Brookland', 'Bono', 'Bay', 'Caraway', 'Lake City']],
  ]],
  ['Missouri', [
    ['Greene County', ['Springfield', 'Republic', 'Strafford', 'Willard', 'Ash Grove', 'Battlefield']],
    ['Christian County', ['Ozark', 'Nixa', 'Clever', 'Sparta', 'Billings']],
    ['Douglas County', ['Ava', 'Goodhope', 'Vanzant']],
    ['Kansas City', ['Kansas City', 'Country Club Plaza', 'Brookside', 'Waldo', 'Westport', 'River Market', 'Crossroads', 'Hyde Park']],
  ]],
]

export default function LocationsPage({ onCitySelect }) {
  return <main className="bg-[#f5f5f2] pt-32 text-ink">
    <header className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-5 py-24 text-center text-white"><img src="/images/window-cleaning-facade.png" alt="" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-black/65"/><div className="relative z-10"><p className="font-display text-xl font-extrabold uppercase">Find us near you</p><h1 className="mt-3 font-headline text-[clamp(4rem,9vw,8rem)] leading-none uppercase"><span className="text-sun">Service</span> Areas</h1><p className="mx-auto mt-6 max-w-3xl text-xl italic">Rise Window Cleaning proudly serves cities across Colorado, Arkansas, and Missouri. Find your town below.</p></div></header>
    {groups.map(([state, counties], index) => <section key={state} className={`px-5 py-20 md:py-28 ${index % 2 ? 'bg-[#0b0b0b] text-white' : 'bg-[#f5f5f2] text-ink'}`}><header className="mb-14 text-center"><p className="font-display text-lg font-extrabold uppercase">Proudly serving</p><h2 className="mt-2 font-headline text-6xl text-sun uppercase sm:text-8xl">{state}</h2></header><div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(320px,0.85fr)_1.15fr] lg:gap-14"><iframe title={`${state} service area map`} src={`https://maps.google.com/maps?q=${encodeURIComponent(state === 'Colorado' ? 'Colorado Springs, Colorado' : state === 'Arkansas' ? 'Jonesboro, Arkansas' : 'Kansas City, Missouri')}&z=7&output=embed`} loading="lazy" className="h-[26rem] w-full rounded-3xl border-0 bg-white shadow-lg"/><div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">{counties.map(([county, cities])=><div key={county}><h3 className="font-headline text-xl text-sun uppercase">{county}</h3><ul className="mt-4 space-y-2">{cities.map((city)=><li key={city}><button onClick={()=>onCitySelect?.(city,state)} className="cursor-pointer text-left hover:text-sun hover:underline">{city}, {state==='Colorado'?'CO':state==='Arkansas'?'AR':'MO'}</button></li>)}</ul></div>)}</div></div></section>)}
  </main>
}
