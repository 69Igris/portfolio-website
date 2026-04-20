import { useEffect, useState } from 'react'

export function useMousePosition() {
  const [state, setState] = useState({
    x: -100,
    y: -100,
    enabled: false,
  })

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const media = window.matchMedia('(any-pointer: fine)')

    const updatePointerSupport = () => {
      setState((previous) => ({
        ...previous,
        enabled: media.matches,
      }))
    }

    const onPointerMove = (event) => {
      if (!media.matches && event.pointerType !== 'mouse') {
        return
      }

      setState((previous) => ({
        ...previous,
        enabled: true,
        x: event.clientX,
        y: event.clientY,
      }))
    }

    const onMouseMove = (event) => {
      setState((previous) => ({
        ...previous,
        enabled: true,
        x: event.clientX,
        y: event.clientY,
      }))
    }

    updatePointerSupport()

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', updatePointerSupport)
    } else {
      media.addListener(updatePointerSupport)
    }

    window.addEventListener('pointermove', onPointerMove, {
      passive: true,
    })
    window.addEventListener('mousemove', onMouseMove, {
      passive: true,
    })

    return () => {
      if (typeof media.removeEventListener === 'function') {
        media.removeEventListener('change', updatePointerSupport)
      } else {
        media.removeListener(updatePointerSupport)
      }

      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return state
}