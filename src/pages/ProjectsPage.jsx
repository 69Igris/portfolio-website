import HorizontalGallery from '../components/moving/HorizontalGallery'
import Marquee from '../components/moving/Marquee'
import PageHero from '../components/PageHero'
import WinsStrip from '../components/WinsStrip'
import { builds, projectsPage, stack } from '../content/site'

export default function ProjectsPage() {
  return (
    <>
      <PageHero shape={3} align="center" eyebrow="What I've built" title={projectsPage.title} lead={projectsPage.lead} />
      <HorizontalGallery id="builds" shape={3} heading="Everything I've shipped." items={builds} />
      <div className="stack-strip" aria-label="Stack">
        <Marquee items={stack[0]} label="AI tools I use" duration={45} />
        <Marquee items={stack[1]} label="Engineering tools I use" duration={50} reverse />
      </div>
      <section data-shape="2" aria-labelledby="wins-title">
        <div className="wrap">
          <h2 id="wins-title">Wins.</h2>
          <WinsStrip />
        </div>
      </section>
    </>
  )
}
