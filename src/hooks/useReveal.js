import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from '../lib/gsap'

/** Fades and lifts every [data-reveal] child when it scrolls into view. */
export default function useReveal(revealContent = false) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const prefersReducedMotion = reducedMotion()
      const selector = revealContent
        ? '[data-reveal], h1, h2, h3, p, img, video, iframe, button, a[href], summary, li'
        : '[data-reveal]'
      gsap.utils.toArray(selector, ref.current).forEach((el) => {
        gsap.fromTo(el, {
          y: prefersReducedMotion ? 0 : 56,
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: prefersReducedMotion ? 0.35 : 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true, invalidateOnRefresh: true },
        })
      })
      requestAnimationFrame(() => ScrollTrigger.refresh())
    },
    { scope: ref },
  )

  return ref
}
