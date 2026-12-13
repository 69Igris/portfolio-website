import AskSection from '../components/AskAaryan/AskSection'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import Hero from '../components/Hero'
import Marquee from '../components/moving/Marquee'
import Ticker from '../components/moving/Ticker'
import Work from '../components/Work'
import { insights, stack } from '../content/site'

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="stack-strip" aria-label="Stack">
        <Marquee items={stack[0]} label="AI tools I use" duration={45} />
        <Marquee items={stack[1]} label="Engineering tools I use" duration={50} reverse />
      </div>
      <Experience />
      <Work />
      <section id="insights" data-shape="2" aria-labelledby="insights-title">
        <div className="wrap">
          <h2 id="insights-title">How I build, and what I've done.</h2>
          <Ticker items={insights} label="Principles and wins" />
        </div>
      </section>
      <AskSection />
      <Contact />
    </>
  )
}
