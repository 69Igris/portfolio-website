import { ask } from '../../content/site'
import AskTerminal from './AskTerminal'

export default function AskSection() {
  return (
    <section id="ask" data-shape="3" aria-labelledby="ask-title">
      <div className="wrap">
        <h2 id="ask-title">{ask.heading}</h2>
        <p className="sub">{ask.sub}</p>
        <AskTerminal />
        <p className="note">{ask.note}</p>
      </div>
    </section>
  )
}
