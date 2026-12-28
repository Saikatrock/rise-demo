import { useState } from 'react'
import Button from '../ui/Button'
import useReveal from '../../hooks/useReveal'

const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/RISE+Window+Cleaning/@39.1046539,-104.8657132,17z/data=!4m8!3m7!1s0x8ef49a8727a0bfc9:0x5e94d6ea0ae670fa!8m2!3d39.1046539!4d-104.8631383!9m1!1b1!16s%2Fg%2F11ldh66r1_'
const reviews = [
  { author: 'Blanca E Cervantes', date: '11 days ago', text: 'I just had my windows cleaned by Rise Window Cleaning. The worker was Zayne and was completed very well and quickl...' },
  { author: 'Gloria Salmon', date: '12 days ago', text: 'He was very nice and worked hard to get my windows spotless.' },
  { author: 'Chris Swahn', date: '15 days ago', text: 'Great job, thank you' },
  { author: 'T P', date: '16 days ago', text: 'Locario did a beautiful job on cleaning our windows. He took pride in his work and was very conscientious. Thank you!' },
  { author: 'MFS', date: '17 days ago', text: 'A great. Job !! Will have him back in 6 months. !!' },
  { author: 'David Wellington', date: '17 days ago', text: 'Nathan is awesome He cares, polite and shows attention to detail' },
  { author: 'HOLLY Roys', date: '18 days ago', text: 'Amazing job! Very good communication. Great price and quality service. I will definitely use RISE again!' },
  { author: 'Sarah Miller', date: '18 days ago', text: 'It was dark when I got home but even in the dark I could tell my windows looked really good! Thanks so much and thank...' },
  { author: 'Patricia Schmitter', date: '18 days ago', text: 'Thank you! Everything looks great!' },
  { author: 'Liz Barron', date: '18 days ago', text: 'RISE Window Cleaning sent Nathan this morning for our quarterly window washing (outdoors only today). Nathan...' },
  { author: 'Claudia Satchell', date: '19 days ago', text: 'Tony always does an exceptional job. He likes a good challenge and takes it all in step by step. Rise is a great company. I...' },
  { author: 'Jan Doyle', date: '20 days ago', text: "This Crew pays attention to the finer points of cleaning the windows and screens and doors. I wasn't sure I really..." },
  { author: 'erika gelgand', date: '1 month ago', text: 'Such a beautiful sight- clean windows!! The tech was very respectful and thorough. Glad we have this service' },
  { author: 'Charles Thinger', date: '1 month ago', text: 'Nathan did a phenomenal job - we love our sparkling windows!!' },
  { author: 'John Gue', date: '1 month ago', text: 'Great staff, responsive and Windows look great' },
  { author: 'Melanie Gibson', date: '1 month ago', text: 'John was prompt, , polite, professional, and did a great job.' },
  { author: 'Chelsea Soucie', date: '1 month ago', text: 'Great service and cleaned with excellent attention to details. Locario was a great communicator and cares about his work!...' },
  { author: 'Colorado Womyn', date: '1 month ago', text: "John is a Nice gentleman. Did a decent job. Would recommend him everytime! Got the high windows that I can’t reach...." },
  { author: 'Karen Fay', date: '1 month ago', text: 'The window cleaner had a cancellation and called to see if I was ok with an...' },
  { author: 'Jason Sesko', date: '1 month ago', text: 'Great job to John. He performed my project very well and alone should’ve...' },
  { author: 'Ken Bedingfield', date: '1 month ago', text: 'Great crew. Thanks!' },
]
const reviewsPerPage = 6

function GoogleWordmark() {
  return (
    <span aria-label="Google" className="font-sans text-3xl tracking-[-0.08em]">
      <span className="text-[#4285f4]">G</span><span className="text-[#ea4335]">o</span><span className="text-[#fbbc05]">o</span><span className="text-[#4285f4]">g</span><span className="text-[#34a853]">l</span><span className="text-[#ea4335]">e</span>
    </span>
  )
}

export default function Reviews({ homePreview = false }) {
  const revealRef = useReveal(true)
  const [page, setPage] = useState(0)
  const pageSize = homePreview ? 3 : reviewsPerPage
  const visibleReviews = reviews.slice(page * pageSize, (page + 1) * pageSize)
  const visiblePageCount = Math.ceil(reviews.length / pageSize)

  return (
    <section ref={revealRef} id="reviews" className="scroll-mt-24 min-h-[95svh] bg-[#f0f0ee] px-5 pb-28 pt-32 md:py-32">
      <h1 className="sr-only">Google reviews for Rise Window Cleaning</h1>
      <div className="mx-auto max-w-6xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xl font-bold">
          <GoogleWordmark />
          <span className="text-2xl font-bold text-black">5.0</span>
          <span className="text-3xl leading-none tracking-[0.02em] text-[#fbbc05]" aria-label="5 stars">★★★★★</span>
          <span className="text-sm font-normal text-ink/55">(545)</span>
          <Button href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" className="!px-6 !py-2 text-sm">Write a Review</Button>
        </div>

        <div className="relative mt-8 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article key={review.author} className="min-h-64 rounded-[28px] bg-white p-6 shadow-[0_12px_32px_rgba(11,32,56,0.08)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-[#e8eef2] text-lg font-semibold text-ink/70">
                  {review.author.slice(0, 1).toUpperCase()}
                  <span aria-hidden="true" className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border-2 border-white bg-white font-sans text-base font-bold leading-none text-[#4285f4]">G</span>
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-base font-bold text-ink">{review.author} <span aria-label="Google reviewer" className="text-sm text-[#1683f5]">✿</span></h2>
                  <p className="mt-0.5 text-sm text-ink/50">{review.date}</p>
                </div>
              </div>
              <p className="mt-4 text-2xl leading-none tracking-[0.02em] text-[#fbbc05]" aria-label="5 stars">★★★★★</p>
              <p className="mt-2 line-clamp-4 leading-relaxed text-ink/85">{review.text}</p>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-[#1a73e8] hover:underline">Read more</a>
            </article>
          ))}
          {!homePreview && <button type="button" aria-label="Next reviews" onClick={() => setPage((current) => (current + 1) % visiblePageCount)} className="absolute -right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-3xl leading-none text-white shadow-lg hover:bg-black/65 lg:-right-5">›</button>}
        </div>

        {!homePreview && <div className="mt-6 flex items-center justify-center gap-2" aria-label="Review pages">
          {Array.from({ length: visiblePageCount }, (_, index) => <button key={index} type="button" aria-label={`Show review page ${index + 1}`} aria-current={page === index ? 'page' : undefined} onClick={() => setPage(index)} className={`size-2 rounded-full transition-colors ${page === index ? 'bg-black' : 'bg-black/25'}`} />)}
        </div>}
      </div>
    </section>
  )
}
