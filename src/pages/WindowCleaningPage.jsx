import Hero from '../components/sections/Hero'
import WhatToExpect from '../components/sections/WhatToExpect'
import Services from '../components/sections/Services'
import Memberships from '../components/sections/Memberships'
import Reviews from '../components/sections/Reviews'
import CallToAction from '../components/sections/CallToAction'
import ServiceAreas from '../components/sections/ServiceAreas'
import FollowUs from '../components/sections/FollowUs'

export default function WindowCleaningPage({ play, onCitySelect, onServiceSelect }) {
  return (
    <main>
      <Hero play={play} />
      <WhatToExpect />
      <Services onServiceSelect={onServiceSelect} />
      <Memberships />
      <Reviews homePreview />
      <CallToAction />
      <ServiceAreas onCitySelect={onCitySelect} />
      <FollowUs />
    </main>
  )
}
