import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import HeroSection from '../sections/HeroSection'
import HomeIntroSection from '../sections/HomeIntroSection'
import ProjectsSection from '../sections/ProjectsSection'
import Button from '../components/ui/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function HomePage() {
  useDocumentMeta({
    title: 'Home',
    description:
      'Aaryan Yadav builds immersive, cinematic web experiences with React, Three.js, GSAP, and Framer Motion.',
    canonicalPath: '/',
  })

  return (
    <PageTransition>
      <main id="main-content" className="relative pb-16">
        <HeroSection />
        <HomeIntroSection />

        <ProjectsSection
          id="featured-projects"
          title="Featured projects"
          description="A quick preview of selected work. Explore the full projects page for complete case studies and details."
          featuredOnly
          showViewAll
        />

        <section className="section-shell section-spacing pt-8">
          <div className="glass-panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80">
                Next Step
              </p>
              <h2 className="mt-2 font-display text-2xl text-text-100 sm:text-3xl">
                Want to work together?
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button as={Link} to="/contact" className="text-sm">
                Contact Me
              </Button>
              <Button as={Link} to="/about" variant="ghost" className="text-sm">
                Learn More
              </Button>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}

export default HomePage