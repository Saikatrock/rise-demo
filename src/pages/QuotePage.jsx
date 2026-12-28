import { useState } from 'react'
import Button from '../components/ui/Button'

const steps = ['Location', 'Your info', 'Property', 'Services', 'Address']
const regions = ['Colorado', 'Missouri', 'Arkansas', 'Kansas City']
const servicesList = ['Exterior Windows', 'Interior Windows', 'Track Cleaning', 'Screen Repair', 'Screen Cleaning', 'Holiday Lighting', 'Gutter Cleaning', 'Solar Panel Cleaning']

export default function QuotePage({ onHome }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [form, setForm] = useState({ region: '', property: '', services: [] })
  const update = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }))
    setValidationError('')
  }
  const inputClass = 'w-full rounded-2xl bg-[#f0f0ee] px-6 py-5 text-lg text-ink outline-none ring-sun focus:ring-2'
  const labelClass = 'mb-3 block font-display text-lg font-extrabold text-sun uppercase'
  const toggleService = (name) => update('services', form.services.includes(name) ? form.services.filter((x) => x !== name) : [...form.services, name])
  const continueQuote = () => {
    let error = ''
    if (step === 0 && !form.region) error = 'Choose a service location to continue.'
    if (step === 1) {
      if (!form.firstName?.trim() || !form.lastName?.trim() || !form.email?.trim() || !form.phone?.trim()) {
        error = 'Fill in your name, email, and phone number to continue.'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        error = 'Enter a valid email address to continue.'
      } else if (form.phone.replace(/\D/g, '').length < 10) {
        error = 'Enter a valid phone number to continue.'
      }
    }
    if (step === 2 && !form.property) error = 'Choose a property type to continue.'
    if (step === 3 && form.services.length === 0) error = 'Choose at least one service to continue.'
    if (step === 4 && (!form.address?.trim() || !form.city?.trim() || !form.zip?.trim())) {
      error = 'Fill in your street address, city, and ZIP code to submit your quote.'
    }
    if (error) {
      setValidationError(error)
      return
    }
    setValidationError('')
    if (step === 4) setDone(true)
    else setStep((current) => current + 1)
  }

  if (done) return <main className="grid min-h-screen place-items-center bg-[#0b0b0b] px-5 pt-24 text-center text-white"><div className="max-w-3xl"><div className="mx-auto grid size-28 place-items-center rounded-full bg-sun text-6xl text-ink">✓</div><h1 className="mt-8 font-headline text-6xl text-sun uppercase">Thank you!</h1><p className="mt-5 text-2xl leading-relaxed">Your quote request is on its way to the Rise team. We’ll be in touch shortly, usually within one business day. Prefer to talk now? Call us at (719) 247-1282.</p><Button onClick={onHome} className="mt-10 !px-12 !py-5 text-xl uppercase">Back to home</Button></div></main>

  return <main className="min-h-screen bg-[#0b0b0b] px-5 pb-16 pt-32 text-white">
    <div className="mx-auto max-w-5xl">
      <ol aria-label="Quote request progress" className="mx-auto mb-16 flex max-w-[840px] items-start">
        {steps.map((name, i) => <li key={name} aria-current={i === step ? 'step' : undefined} className="relative flex min-w-0 flex-1 flex-col items-center text-center">
          <span className={`relative z-10 grid size-10 place-items-center rounded-full border-2 font-display text-lg font-extrabold sm:size-16 sm:text-2xl ${i <= step ? 'border-sun bg-sun text-ink' : 'border-white/20 bg-white/[0.06] text-white/55'} ${i === step ? 'ring-4 ring-sun/20 sm:ring-[7px]' : ''}`}>{i + 1}</span>
          <span className={`mt-2 whitespace-nowrap text-[9px] font-bold uppercase tracking-wide sm:mt-3 sm:text-sm ${i <= step ? 'text-white' : 'text-white/45'}`}>{name}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className={`absolute left-[calc(50%+22px)] top-5 h-[2px] w-[calc(100%-44px)] sm:left-[calc(50%+34px)] sm:top-[31px] sm:w-[calc(100%-68px)] ${i < step ? 'bg-sun' : 'bg-white/15'}`} />}
        </li>)}
      </ol>
      <h1 className="mb-12 text-center font-headline text-[clamp(2.5rem,7vw,5.5rem)] leading-none text-sun uppercase">{['Where are you located?', "Let's get to know you", 'What type of property?', 'What services?', 'Property info'][step]}</h1>
      {step === 0 && <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">{regions.map((name)=><button key={name} onClick={()=>update('region',name)} className={`min-h-52 rounded-3xl border-2 bg-gradient-to-b from-white/10 to-white/[0.03] p-8 font-headline text-3xl uppercase transition hover:-translate-y-1 hover:border-sun ${form.region===name?'border-sun':'border-white/10'}`}><span className="mb-5 block text-6xl text-sun">{name==='Colorado'?'▰':name==='Missouri'?'⬟':name==='Arkansas'?'⬢':'▬'}</span>{name}</button>)}</div>}
      {step === 1 && <div className="mx-auto grid max-w-4xl gap-7 sm:grid-cols-2">{[['First name','firstName'],['Last name','lastName'],['Email','email'],['Phone number','phone']].map(([label,key])=><label key={key} className={key==='email'||key==='phone'?'sm:col-span-2':''}><span className={labelClass}>{label}</span><input required className={inputClass} placeholder={key.includes('Name')?'Enter name here':key==='email'?'Enter email here':key==='phone'?'(123) 456 - 7890':''} type={key==='email'?'email':key==='phone'?'tel':'text'} value={form[key]||''} onChange={(e)=>update(key,e.target.value)} /></label>)}</div>}
      {step === 2 && <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">{['Commercial','Residential'].map((name)=><button key={name} onClick={()=>update('property',name)} className={`min-h-64 rounded-3xl border-2 bg-gradient-to-b from-white/10 to-white/[0.03] p-8 font-headline text-3xl uppercase hover:border-sun ${form.property===name?'border-sun':'border-white/10'}`}><span className="mb-5 block text-6xl text-sun">{name==='Commercial'?'▥':'⌂'}</span>{name}</button>)}</div>}
      {step === 3 && <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">{servicesList.map((name)=><button key={name} onClick={()=>toggleService(name)} className={`min-h-40 rounded-3xl border-2 bg-gradient-to-b from-white/10 to-white/[0.03] p-5 font-display font-extrabold uppercase hover:border-sun ${form.services.includes(name)?'border-sun text-sun':'border-white/10'}`}><span className="mb-4 block text-4xl text-sun">✧</span>{name}</button>)}</div>}
      {step === 4 && <div className="mx-auto grid max-w-4xl gap-7 sm:grid-cols-2"><label className="sm:col-span-2"><span className={labelClass}>Address</span><input required className={inputClass} placeholder="Enter street here" value={form.address||''} onChange={(e)=>update('address',e.target.value)} /></label><input required className={inputClass} placeholder="City" value={form.city||''} onChange={(e)=>update('city',e.target.value)} /><input required className={inputClass} placeholder="Zip Code" inputMode="numeric" value={form.zip||''} onChange={(e)=>update('zip',e.target.value)} /></div>}
      {validationError && <p role="alert" className="mx-auto mt-6 max-w-4xl text-center font-semibold text-sun">{validationError}</p>}
      <div className="mt-14 flex items-center justify-between gap-2"><span className="shrink-0 whitespace-nowrap text-xs text-white/55 sm:text-base">Step {step+1} / 5</span><div className="flex shrink-0 gap-2 sm:gap-4">{step===0 ? <Button onClick={onHome} variant="ink" className="whitespace-nowrap !px-4 !py-3 text-xs uppercase sm:!px-8 sm:!py-4 sm:text-base">Back to home</Button> : <Button onClick={()=>{setValidationError('');setStep(step-1)}} variant="ink" className="whitespace-nowrap !px-4 !py-3 text-xs uppercase sm:!px-8 sm:!py-4 sm:text-base">Previous</Button>}<Button onClick={continueQuote} className="whitespace-nowrap !px-5 !py-3 text-xs uppercase sm:!px-10 sm:!py-4 sm:text-base">{step===4?'Request my quote':'Next'}</Button></div></div>
    </div>
  </main>
}
