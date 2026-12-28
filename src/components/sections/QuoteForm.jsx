import { useState } from 'react'
import useReveal from '../../hooks/useReveal'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

const field = 'w-full rounded-xl border-2 border-ink/20 bg-white px-4 py-3 focus:border-ink focus:outline-none'

export default function QuoteForm() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    // TODO: send new FormData(e.currentTarget) to your backend or a form service.
    setSent(true)
  }

  return (
    <section ref={ref} id="contact" className="px-5 py-24">
      <SectionHeading kicker="Get your" title="Free Quote" />
      <form onSubmit={submit} className="mx-auto grid max-w-xl gap-4">
        <input className={field} name="name" placeholder="Your name" aria-label="Your name" required />
        <input className={field} name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required />
        <textarea className={field} name="details" rows="4" placeholder="Tell us about your place" aria-label="Details" />
        <Button type="submit">Send request</Button>
        {sent && (
          <p role="status" className="text-center font-medium">
            Demo only: nothing was sent. Connect this form to a backend.
          </p>
        )}
      </form>
    </section>
  )
}
