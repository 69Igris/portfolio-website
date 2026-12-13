import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { setSection } from '../store/stage'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const MOTION = '(prefers-reduced-motion: no-preference)'
// The pinned horizontal gallery only runs on wide screens with motion allowed.
const WIDE_MOTION = '(min-width: 800px) and (prefers-reduced-motion: no-preference)'

/* ---------------- smooth scroll (one instance for the whole app) ---------------- */

let lenis = null
export const getLenis = () => lenis
/** Current scroll velocity in px/frame (0 without Lenis). Marquees read it every tick. */
export const scrollVelocity = () => lenis?.velocity ?? 0

export function startSmoothScroll() {
  const mm = gsap.matchMedia()
  mm.add(MOTION, () => {
    lenis = new Lenis({ anchors: true, autoRaf: false })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenis = null
    }
  })
  return () => mm.revert()
}

/** Jump to the top of a new page, or to #hash on it. */
export function scrollToRouteTarget(hash) {
  const el = hash ? document.getElementById(hash.slice(1)) : null
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(el ?? 0, { immediate: !el, force: true, duration: 1.2 })
  } else if (el) el.scrollIntoView()
  else window.scrollTo(0, 0)
}

/* ---------------- per-page wiring ---------------- */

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
 * Motion for whatever page is mounted (DESIGN.md §6), under one gsap.matchMedia()
 * so none of it runs for reduced motion. Call again after every route change.
 */
export function setupPageMotion() {
  const mm = gsap.matchMedia()

  mm.add(MOTION, () => {
    // Section headings: line-mask reveal at top 80%.
    const splits = gsap.utils.toArray('main h2').map(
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

    // Cards, jobs and anything marked .reveal: fade up 24px, 0.06s stagger.
    const targets = '.job, .card, .reveal, .chapter, .shipped li, .row-link'
    gsap.set(targets, { autoAlpha: 0, y: 24 })
    ScrollTrigger.batch(targets, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, overwrite: true }),
    })

    // Experience timeline: the accent line draws itself as you scroll.
    gsap.utils.toArray('.timeline').forEach((tl) => {
      gsap.fromTo(
        tl.querySelector('.tl-fill'),
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: true } },
      )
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
    }
  })

  // Pinned horizontal gallery: vertical scroll drives the track sideways.
  mm.add(WIDE_MOTION, () => {
    gsap.utils.toArray('.hscroll').forEach((section) => {
      const viewport = section.querySelector('.hs-viewport')
      const track = section.querySelector('.hs-track')
      const bar = section.querySelector('.hs-bar i')
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
        },
      })
      // Cards tilt slightly while the track is moving fast, then settle.
      gsap.utils.toArray(track.children).forEach((card) => {
        gsap.from(card, {
          rotate: 3,
          yPercent: 8,
          autoAlpha: 0.3,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', end: 'left 55%', scrub: true },
        })
      })
    })
  })

  ScrollTrigger.refresh()
  return () => mm.revert()
}

/** Route change: content eases in while the cloud bursts into the new page's shape. */
export function pageEnter() {
  if (prefersReducedMotion()) return
  gsap.from('main', { opacity: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all' })
}

/** Hero reveal: H1 lines slide up through a mask, the rest fades up. */
export function revealHero() {
  document.documentElement.classList.remove('intro')
  if (prefersReducedMotion()) return
  const tl = gsap.timeline()
  tl.from('main .hero h1 .li', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.08 })
  tl.from('main .hero .rv', { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.06 }, 0.25)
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
