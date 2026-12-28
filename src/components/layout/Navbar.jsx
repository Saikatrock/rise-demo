import { useState } from 'react'
import Button from '../ui/Button'
import RiseLogo from '../ui/RiseLogo'

const links = [
  ['Services', '#services'],
  ['Plans', '#plans'],
  ['Areas', '#areas'],
]

export default function Navbar({ view, onSwitch, onNavigate, onLogoClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const goToPlans = () => {
    setMenuOpen(false)
    if (view !== 'windows') {
      onNavigate('windows')
      window.setTimeout(() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' }), 120)
      return
    }
    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })
  }
  if (['windows', 'lights', 'about', 'reviews', 'blog', 'contact'].includes(view)) {
    const isHome = view === 'windows'
    const pageLinkClass = (page) => `cursor-pointer transition-colors hover:text-sun ${view === page ? 'text-sun' : ''}`

    return (
      <nav className={`fixed inset-x-3 top-3 z-[60] mx-0 box-border flex h-[60px] flex-nowrap items-center justify-between gap-2 rounded-full border border-white/10 bg-black/55 px-4 text-white shadow-lg sm:inset-x-6 sm:top-5 sm:mx-auto sm:max-w-[1160px] sm:gap-3 sm:px-6 md:z-40 md:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] ${menuOpen ? 'backdrop-blur-none' : 'backdrop-blur-xl'}`}>
        <button onClick={onLogoClick} className="inline-flex shrink-0 cursor-pointer border-0 bg-transparent p-0 leading-none">
          <RiseLogo />
        </button>
        <ul className="hidden items-center gap-6 font-display text-sm font-extrabold uppercase lg:flex xl:gap-10">
          <li><button onClick={() => onNavigate('about')} className={pageLinkClass('about')}>About us</button></li>
          <li><button onClick={() => onNavigate('reviews')} className={pageLinkClass('reviews')}>Reviews</button></li>
          <li><button onClick={() => onNavigate('blog')} className={pageLinkClass('blog')}>Blog</button></li>
        </ul>
        <div className="hidden shrink-0 items-center gap-2 sm:gap-3 lg:flex lg:justify-self-end">
          <Button onClick={() => onNavigate('quote')} className="!px-4 !py-1.5 text-xs sm:!px-6 sm:!py-2 sm:text-sm">Free quote</Button>
          <button onClick={() => onNavigate('contact')} className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink transition-colors hover:bg-sun sm:px-6 sm:py-2 sm:text-sm">Contact us</button>
        </div>
        <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid size-11 shrink-0 place-content-center gap-1.5 rounded-full border-0 bg-transparent p-0 text-white lg:hidden">
          <span className="h-0.5 w-7 rounded bg-current" />
          <span className="h-0.5 w-7 rounded bg-current" />
          <span className="h-0.5 w-7 rounded bg-current" />
        </button>
        {menuOpen && <div className="fixed inset-0 z-[80] flex h-[100dvh] flex-col bg-[#0b0b0b] text-white lg:hidden">
          <div className="flex h-[70px] shrink-0 items-center justify-between rounded-b-3xl border border-white/10 px-4">
            <button type="button" aria-label="Go to home" onClick={() => { setMenuOpen(false); onLogoClick() }} className="cursor-pointer border-0 bg-transparent p-0"><RiseLogo /></button>
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="grid size-11 cursor-pointer place-items-center border-0 bg-transparent text-4xl font-light leading-none text-white">×</button>
          </div>
          <nav className="mt-16 flex-1 overflow-y-auto">
            <ul className="divide-y divide-white/10 border-y border-white/10 font-display text-lg font-extrabold uppercase">
              <li><button onClick={() => { onNavigate('about'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">About us</button></li>
              <li><button onClick={() => { onNavigate('reviews'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">Reviews</button></li>
              <li><button onClick={() => { onNavigate('blog'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">Blog</button></li>
              <li><button onClick={goToPlans} className="w-full cursor-pointer px-5 py-4 text-left">Pricing</button></li>
              <li><button onClick={() => { onNavigate('locations'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">Locations</button></li>
              <li><button onClick={() => { onNavigate('locations'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">Kansas City</button></li>
              <li><button onClick={() => { onNavigate('contact'); setMenuOpen(false) }} className="w-full cursor-pointer px-5 py-4 text-left">Business info</button></li>
            </ul>
          </nav>
          <div className="grid shrink-0 gap-3 px-0 pb-4 pt-5 [padding-bottom:calc(1rem+env(safe-area-inset-bottom))]">
            <Button onClick={() => { onNavigate('quote'); setMenuOpen(false) }} className="w-full text-center text-xs font-extrabold uppercase !px-4 !py-2">Free quote</Button>
            <button onClick={() => { onNavigate('contact'); setMenuOpen(false) }} className="w-full cursor-pointer rounded-full bg-white px-4 py-2 text-center font-display text-xs font-extrabold text-ink uppercase">Contact us</button>
          </div>
        </div>}
      </nav>
    )
  }

  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 bg-foam/90 px-4 py-3 backdrop-blur md:px-10">
      <button type="button" onClick={onLogoClick} className="cursor-pointer"><RiseLogo /></button>
      {view === 'windows' && (
        <ul className="hidden gap-8 font-medium md:flex">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="hover:underline">{label}</a></li>
          ))}
        </ul>
      )}
      <div className="flex items-center gap-3">
        <button onClick={onSwitch} className="cursor-pointer text-sm font-medium underline">
          {view === 'windows' ? 'Holiday lights' : 'Window cleaning'}
        </button>
        <Button href="#contact" className="!px-4 !py-1.5 text-sm">Free quote</Button>
      </div>
    </nav>
  )
}
