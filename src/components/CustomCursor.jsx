import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

const MotionDiv = motion.div

function CustomCursor() {
  const { x, y, enabled } = useMousePosition()
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)

  useEffect(() => {
    if (!enabled) {
      return
    }

    pointerX.set(x)
    pointerY.set(y)
  }, [enabled, pointerX, pointerY, x, y])

  const ringX = useSpring(pointerX, { stiffness: 340, damping: 28, mass: 0.22 })
  const ringY = useSpring(pointerY, { stiffness: 340, damping: 28, mass: 0.22 })
  const dotX = useSpring(pointerX, { stiffness: 700, damping: 44, mass: 0.15 })
  const dotY = useSpring(pointerY, { stiffness: 700, damping: 44, mass: 0.15 })

  if (!enabled) {
    return null
  }

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[110]">
      <MotionDiv
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-300/55 bg-accent-300/5 backdrop-blur-sm"
      />

      <MotionDiv
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-300 shadow-[0_0_20px_rgba(121,255,224,0.8)]"
      />
    </div>
  )
}

export default CustomCursor