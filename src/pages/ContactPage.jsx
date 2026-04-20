import PageTransition from '../components/PageTransition'
import ContactSection from '../sections/ContactSection'
import PageIntroSection from '../sections/PageIntroSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Share your goals and timeline. Aaryan Yadav is available for full-time roles, consulting, and selected freelance projects.',
    canonicalPath: '/contact',
  })

  return (
    <PageTransition>
      <main id="main-content" className="pb-16">
        <PageIntroSection
          eyebrow="Contact"
          title="Let’s collaborate on your next product experience"
          description="I am available for full-time roles, consulting, and selected freelance projects focused on modern web interfaces."
        />

        <ContactSection
          id="contact-form"
          title="Start the conversation"
          description="Share your goals and timeline. I will get back with a thoughtful plan and execution approach."
        />
      </main>
    </PageTransition>
  )
}

export default ContactPage