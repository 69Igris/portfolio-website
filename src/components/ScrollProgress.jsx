import { motion, useScroll, useSpring } from 'framer-motion'

const MotionDiv = motion.div

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.18,
  })

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3px] bg-transparent">
      <MotionDiv
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-accent-300 via-sun-400 to-accent-400 shadow-[0_0_18px_rgba(121,255,224,0.9)]"
      />
    </div>
  )
}

export default ScrollProgress