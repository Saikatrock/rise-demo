import useReveal from '../../hooks/useReveal'

const serviceRegions = [
  {
    name: 'Colorado',
    map: 'Colorado Springs, Colorado',
    areas: [
      { name: 'Colorado Springs', places: ['Broadmoor', 'Cheyenne Canyon', 'Old Colorado City', 'Briargate', 'Powers Corridor', 'Stetson Hills', 'Wolf Ranch', 'Rockrimmon', 'Northgate'] },
      { name: 'El Paso County' },
      { name: 'Teller County' },
      { name: 'Douglas County' },
      { name: 'Arapahoe County' },
      { name: 'County of Denver' },
      { name: 'Adams County' },
      { name: 'Jefferson County' },
    ],
  },
  {
    name: 'Arkansas',
    map: 'Jonesboro, Arkansas',
    areas: [{ name: 'Greene County' }, { name: 'Lawrence County' }, { name: 'Craighead County' }],
  },
  {
    name: 'Kansas City',
    map: 'Kansas City, Missouri',
    areas: [{ name: 'Kansas City' }],
  },
]

export default function ServiceAreas({ onCitySelect }) {
  const ref = useReveal(true)

  return (
    <section ref={ref} id="areas" className="bg-[#0b0b0b] px-5 py-24 text-white md:py-32">
      <header className="mb-16 text-center">
        <p className="font-display text-lg font-extrabold uppercase sm:text-2xl">Proudly serving</p>
        <h2 className="mt-2 font-headline text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.045em] text-sun uppercase">Near you</h2>
      </header>
      <div className="service-area-regions mx-auto w-full space-y-20 md:space-y-32">
        {serviceRegions.map((region) => (
          <div key={region.name} data-reveal>
            <h3 className="mb-5 font-headline text-4xl tracking-tight text-sun uppercase sm:mb-8 sm:text-5xl">{region.name}</h3>
            <div className="service-area-grid items-start">
              <iframe
                title={`${region.map} service area map`}
                src={`https://www.google.com/maps?output=embed&q=${encodeURIComponent(region.map)}&z=8`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="service-area-map block h-[clamp(16rem,65vw,22rem)] w-full min-w-0 border-0 bg-[#1A1A1A] shadow-xl"
              />
              <div className="divide-y divide-white/15 border-y border-white/15">
                {region.areas.map((area) => (
                  <details key={area.name} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center gap-4 font-display text-xl font-bold sm:text-2xl">
                      <span className="text-sun transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
                      {area.name}
                    </summary>
                    {area.places ? (
                      <ul className="space-y-3 pl-9 pt-4 text-lg italic text-white/75">
                        {area.places.map((place) => <li key={place}><button onClick={() => onCitySelect?.(place, region.name)} className="cursor-pointer text-left hover:text-sun hover:underline">{place}</button></li>)}
                      </ul>
                    ) : (
                      <p className="pl-9 pt-3 text-white/70">Professional window cleaning for homes and businesses in {area.name}.</p>
                    )}
                  </details>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
