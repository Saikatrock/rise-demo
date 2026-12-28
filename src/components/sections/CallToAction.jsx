import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../../lib/gsap'
import Button from '../ui/Button'

export default function CallToAction() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.fromTo(
        '[data-slide]',
        { xPercent: (i) => (i ? 25 : -25) },
        { xPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true } },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="hidden" aria-hidden="true"><Button href="#top">Free quote</Button></section>
  )
}
