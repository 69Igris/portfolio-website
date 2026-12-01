import { useEffect, useRef } from 'react'
import { work } from '../content/site'
import { countUp } from '../motion/motion'

function Win({ value, suffix, label }) {
  const num = useRef()
  useEffect(() => countUp(num.current, value, suffix), [value, suffix])
  return (
    <li>
      <b>
        <span className="sr-only">{value + suffix}</span>
        <span aria-hidden="true" ref={num}>
          {value + suffix}
        </span>
      </b>
      <small>{label}</small>
    </li>
  )
}

export default function WinsStrip() {
  return (
    <ul className="wins" aria-label="Wins">
      {work.wins.map((w) => (
        <Win key={w.label} {...w} />
      ))}
    </ul>
  )
}
