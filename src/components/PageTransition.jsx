import { motion } from 'framer-motion'
import { pageTransition, pageVariants } from '../animations/framerVariants'

const MotionDiv = motion.div

function PageTransition({ children }) {
  return (
    <MotionDiv
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </MotionDiv>
  )
}

export default PageTransition