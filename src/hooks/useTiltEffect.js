import { useEffect, useRef } from 'react'

export function useTiltEffect({ max = 8, scale = 1.012 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current

    if (!node || typeof window === 'undefined') {
      return undefined
    }

    const media = window.matchMedia('(pointer: fine)')

    const onPointerMove = (event) => {
      if (!media.matches) {
        return
      }

      const rect = node.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      const rotateY = ((x - rect.width / 2) / rect.width) * (max * 2)
      const rotateX = ((rect.height / 2 - y) / rect.height) * (max * 2)

      node.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
      node.style.setProperty('--spotlight-x', `${x}px`)
      node.style.setProperty('--spotlight-y', `${y}px`)
      node.style.borderColor = 'rgba(121, 255, 224, 0.42)'
    }

    const onPointerLeave = () => {
      node.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
      node.style.borderColor = 'rgba(255, 255, 255, 0.1)'
    }

    node.addEventListener('pointermove', onPointerMove)
    node.addEventListener('pointerleave', onPointerLeave)

    return () => {
      node.removeEventListener('pointermove', onPointerMove)
      node.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [max, scale])

  return ref
}