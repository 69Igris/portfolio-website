import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function createRevealAnimation(scope, options = {}) {
  const { start = 'top 84%', distance = 28 } = options
  const elements = scope.querySelectorAll('[data-reveal]')

  if (!elements.length) {
    return () => {}
  }

  const mediaQuery = gsap.matchMedia()
  const context = gsap.context(() => {
    mediaQuery.add('(prefers-reduced-motion: no-preference)', () => {
      elements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: distance,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start,
              once: true,
            },
          },
        )
      })
    })

    mediaQuery.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(elements, { y: 0, autoAlpha: 1 })
    })
  }, scope)

  return () => {
    context.revert()
    mediaQuery.revert()
  }
}