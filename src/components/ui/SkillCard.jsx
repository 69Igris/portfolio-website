import { memo } from 'react'
import { motion } from 'framer-motion'

const MotionDiv = motion.div

const SkillCard = memo(function SkillCard({ skill }) {
  return (
    <article className="glass-card p-5 sm:p-6" data-reveal>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="font-display text-lg font-medium text-text-100">{skill.title}</h3>
        <span className="font-mono text-xs text-accent-300">{skill.level}%</span>
      </div>

      <p className="muted-copy text-sm">{skill.description}</p>

      <div className="mt-5 h-2 rounded-full bg-white/10">
        <MotionDiv
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-2 rounded-full bg-gradient-to-r from-accent-400 via-accent-300 to-sun-400"
        />
      </div>
    </article>
  )
})

export default SkillCard