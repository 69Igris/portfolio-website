import { useSyncExternalStore } from 'react'

// Tiny shared store between the DOM (scroll, Ask terminal) and the WebGL stage.
// The stage reads `stage` directly every frame, so nothing re-renders per frame.
//
// shape: 0 sphere · 1 helix · 2 clusters · 3 wave · 4 ring · 5 "AY" intro
// section: index of the section currently in view (drives offset + opacity)
export const stage = {
  shape: 5,
  section: 0,
  introDone: false,
  version: 0, // bumps on every change, so a reduced-motion stage knows to redraw
}

const listeners = new Set()
const emit = () => {
  stage.version++
  listeners.forEach((l) => l())
}

export function setSection(i) {
  stage.section = i
  // While the "AY" intro is still holding, don't cut it short for the hero.
  if (stage.introDone || i !== 0) stage.shape = i
  if (i !== 0) stage.introDone = true
  emit()
}

export function finishIntro() {
  if (stage.introDone) return
  stage.introDone = true
  stage.shape = stage.section
  emit()
}

// The stage registers its scatter implementation; anything can call scatter().
let scatterImpl = () => {}
export const registerScatter = (fn) => {
  scatterImpl = fn
}
export const scatter = (force = 0.18) => scatterImpl(force)

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export const useActiveSection = () =>
  useSyncExternalStore(subscribe, () => stage.section)
export const subscribeStage = subscribe
