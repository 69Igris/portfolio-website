import { useLayoutEffect } from 'react'
import { createRevealAnimation } from '../animations/gsapAnimations'

export function useGsapReveal(scopeRef, options = {}) {
  const { start = 'top 84%', distance = 28 } = options

  useLayoutEffect(() => {
    if (!scopeRef.current) {
      return undefined
    }

    return createRevealAnimation(scopeRef.current, {
      start,
      distance,
    })
  }, [scopeRef, start, distance])
}