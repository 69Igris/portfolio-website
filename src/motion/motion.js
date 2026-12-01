import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { setSection } from '../store/stage'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const MOTION = '(prefers-reduced-motion: no-preference)'

/**
 * Section tracking (always on, reduced motion included): the section crossing
 * the middle of the viewport picks the cloud's shape, offset and opacity.
 */
export function trackSections() {
  const triggers = [...document.querySelectorAll('section[data-shape]')].map((el) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && setSection(Number(el.dataset.shape)),
    }),
  )
  return () => triggers.forEach((t) => t.kill())
}

/**
 * All motion polish (DESIGN.md §6) under one gsap.matchMedia(), so none of it
 * runs when the visitor prefers reduced motion. Returns a cleanup function.
 */
export function setupMotion() {
  const mm = gsap.matchMedia()

  mm.add(MOTION, () => {
    // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
    const lenis = new Lenis({ anchors: true, autoRaf: false })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Section headings: line-mask reveal at top 80%.
    const splits = gsap.utils.toArray('h2').map(
      (h) =>
        new SplitText(h, {
          type: 'lines',
          linesClass: 'ln',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              ease: 'power4.out',
              stagger: 0.08,
              scrollTrigger: { trigger: h, start: 'top 80%', once: true },
            }),
        }),
    )

    // Cards and jobs: fade up 24px, 0.06s stagger.
    gsap.set('.job, .card', { autoAlpha: 0, y: 24 })
    ScrollTrigger.batch('.job, .card', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, overwrite: true }),
    })

    // Magnetic CTAs: pull toward the cursor by up to 8px (fine pointers only).
    const offs = []
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      gsap.utils.toArray('.magnetic').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
          xTo(gsap.utils.clamp(-1, 1, dx) * 8)
          yTo(gsap.utils.clamp(-1, 1, dy) * 8)
        }
        const leave = () => (xTo(0), yTo(0))
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        offs.push(() => (el.removeEventListener('pointermove', move), el.removeEventListener('pointerleave', leave)))
      })
    }

    return () => {
      offs.forEach((off) => off())
      splits.forEach((s) => s.revert())
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  })

  return () => mm.revert()
}

/** Hero reveal once the intro hands over: H1 lines slide up, the rest fades up. */
export function revealHero() {
  document.documentElement.classList.remove('intro')
  if (prefersReducedMotion()) return
  const tl = gsap.timeline()
  tl.from('#hero h1 .li', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.08 })
  tl.from('#hero .rv', { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.06 }, 0.25)
}

/** Count a number up from 0 when it scrolls into view. */
export function countUp(el, value, suffix) {
  if (prefersReducedMotion()) return () => {}
  const o = { v: 0 }
  el.textContent = '0' + suffix
  const tween = gsap.to(o, {
    v: value,
    duration: 1.6,
    ease: 'power2.out',
    onUpdate: () => (el.textContent = Math.round(o.v) + suffix),
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
  })
  return () => {
    tween.scrollTrigger?.kill()
    tween.kill()
    el.textContent = value + suffix
  }
}
