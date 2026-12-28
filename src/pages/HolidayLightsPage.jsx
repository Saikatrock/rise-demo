import HolidayHero from '../components/sections/HolidayHero'
import HolidayIntro from '../components/sections/HolidayIntro'
import HolidayDetails from '../components/sections/HolidayDetails'

export default function HolidayLightsPage({ play }) {
  return (
    <main>
      <HolidayHero play={play} />
      <HolidayIntro />
      <HolidayDetails />
    </main>
  )
}
