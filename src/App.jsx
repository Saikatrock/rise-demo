import { useEffect, useLayoutEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import Intro from './components/intro/Intro'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WindowCleaningPage from './pages/WindowCleaningPage'
import HolidayLightsPage from './pages/HolidayLightsPage'
import About from './components/sections/About'
import Reviews from './components/sections/Reviews'
import Blog from './components/sections/Blog'
import CityPage from './pages/CityPage'
import ServicePage from './pages/ServicePage'
import LocationsPage from './pages/LocationsPage'
import QuotePage from './pages/QuotePage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [view, setView] = useState('windows')
  const [intro, setIntro] = useState(true)
  const [selectedCity, setSelectedCity] = useState({ city: 'Broadmoor', region: 'Colorado' })
  const [selectedService, setSelectedService] = useState(null)
  const [selectedBlogPost, setSelectedBlogPost] = useState(null)

  useEffect(() => {
    document.body.style.overflow = intro ? 'hidden' : ''
  }, [intro])

  // Reset after the new page has rendered so browser scroll anchoring cannot
  // leave a newly selected page positioned at the previous view's scroll offset.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    ScrollTrigger.refresh()
  }, [view])

  useLayoutEffect(() => {
    if (!intro) requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [intro])

  useEffect(() => {
    const openQuote = () => show('quote')
    window.addEventListener('open-quote', openQuote)
    return () => window.removeEventListener('open-quote', openQuote)
  }, [])

  const show = (next) => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setView(next)
    setIntro(false)
  }

  const showIntro = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setView('windows')
    setIntro(true)
  }

  const Page = view === 'windows'
    ? WindowCleaningPage
    : view === 'lights'
      ? HolidayLightsPage
      : view === 'about'
        ? About
        : view === 'reviews'
          ? Reviews
        : view === 'blog'
          ? Blog
          : view === 'blogArticle'
            ? Blog
          : view === 'city'
            ? CityPage
            : view === 'locations'
              ? LocationsPage
            : view === 'quote'
              ? QuotePage
              : view === 'contact'
                ? ContactPage
                : ServicePage

  return (
    <>
      {intro && <Intro onDone={show} />}
      <div inert={intro}>
        {!intro && view !== 'quote' && <Navbar
          view={['city', 'service', 'locations'].includes(view) ? 'windows' : view === 'blogArticle' ? 'blog' : view}
          onNavigate={show}
          onLogoClick={showIntro}
          onSwitch={() => show(view === 'lights' ? 'windows' : 'lights')}
        />}
        {view === 'windows' ? (
          <Page play={!intro} onCitySelect={(city, region) => { setSelectedCity({ city, region }); show('city') }} onServiceSelect={(service) => { setSelectedService(service); show('service') }} />
        ) : view === 'city' ? (
          <Page {...selectedCity} onBack={() => show('windows')} />
        ) : view === 'service' ? (
          <Page service={selectedService} onBack={() => show('windows')} />
        ) : view === 'locations' ? (
          <Page onCitySelect={(city, region) => { setSelectedCity({ city, region }); show('city') }} />
        ) : view === 'quote' ? (
          <Page onHome={() => show('windows')} />
        ) : view === 'blog' ? (
          <Page onBack={() => show('windows')} onOpenPost={(post) => { setSelectedBlogPost(post); show('blogArticle') }} />
        ) : view === 'blogArticle' ? (
          <Page post={selectedBlogPost} onBack={() => show('blog')} onQuote={() => show('quote')} />
        ) : (
          <Page play={!intro} />
        )}
        {view !== 'quote' && <Footer
          onHome={() => show('windows')}
          onLogoClick={showIntro}
          onHolidayLights={() => show('lights')}
          onServiceSelect={(service) => { setSelectedService(service); show('service') }}
          onCitySelect={(city, region) => { setSelectedCity({ city, region }); show('city') }}
          onLocations={() => show('locations')}
        />}
      </div>
    </>
  )
}
