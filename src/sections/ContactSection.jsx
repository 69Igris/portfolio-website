import { useRef, useState } from 'react'
import { AtSign, Globe, Link, Mail, Send } from 'lucide-react'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { contactEmail, socialLinks } from '../utils/constants'

const socialIconMap = {
  GitHub: Globe,
  LinkedIn: Link,
  X: AtSign,
}

// RFC-5322 practical subset — good enough for form validation.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const MAX_NAME_LENGTH = 120
const MAX_EMAIL_LENGTH = 254
const MAX_MESSAGE_LENGTH = 4000

function ContactSection({
  id = 'contact',
  title = 'Let’s build something unforgettable',
  description =
    'If you are hiring or planning a high-impact product, I would love to collaborate on the next chapter.',
}) {
  const sectionRef = useRef(null)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  useGsapReveal(sectionRef)

  const onSubmit = (event) => {
    event.preventDefault()
    setSubmitError('')
    setSubmitMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)

    // Spam honeypot — silently discard bot submissions.
    if (String(formData.get('website') ?? '').trim() !== '') {
      setSubmitMessage('Thanks! Your default mail app has been opened.')
      form.reset()
      return
    }

    const name = String(formData.get('name') ?? '').trim().slice(0, MAX_NAME_LENGTH)
    const email = String(formData.get('email') ?? '').trim().slice(0, MAX_EMAIL_LENGTH)
    const message = String(formData.get('message') ?? '').trim().slice(0, MAX_MESSAGE_LENGTH)

    if (!name || !email || !message) {
      setSubmitError('Please fill in name, email, and message.')
      return
    }

    if (!EMAIL_REGEX.test(email)) {
      setSubmitError('Please enter a valid email address.')
      return
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    )

    // Use an anchor-style navigation to avoid replacing window history,
    // and open the user's mail client without blocking the page.
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSubmitMessage('Thanks! Your default mail app has been opened.')
    form.reset()
  }

  return (
    <section id={id} ref={sectionRef} className="section-shell section-spacing pb-24">
      <SectionTitle
        eyebrow="Contact"
        title={title}
        description={description}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <form onSubmit={onSubmit} className="glass-card space-y-4 p-6" noValidate>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-text-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH}
              className="input-shell"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-text-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={MAX_EMAIL_LENGTH}
              inputMode="email"
              spellCheck="false"
              className="input-shell"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-text-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              maxLength={MAX_MESSAGE_LENGTH}
              className="input-shell resize-y"
            />
          </div>

          {/* Honeypot — bots fill hidden fields; humans don't. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <Button type="submit" className="w-full gap-2 sm:w-auto">
            <Send size={16} />
            Send Message
          </Button>

          <p
            aria-live="polite"
            role="status"
            className="min-h-5 text-sm text-accent-300"
          >
            {submitMessage}
          </p>
          <p
            aria-live="assertive"
            role="alert"
            className="min-h-5 text-sm text-red-400"
          >
            {submitError}
          </p>
        </form>

        <aside className="glass-card flex flex-col gap-5 p-6" data-reveal>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/80">Preferred Contact</p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-text-100 transition hover:text-accent-300"
            >
              <Mail size={15} />
              {contactEmail}
            </a>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/80">Social</p>
            {socialLinks.map((social) => {
              const Icon = socialIconMap[social.label]

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-300 transition hover:border-accent-300/40 hover:text-text-100"
                >
                  <span className="inline-flex items-center gap-2">
                    {Icon ? <Icon size={16} /> : null}
                    {social.label}
                  </span>
                  <span className="text-xs text-accent-300">{social.handle}</span>
                </a>
              )
            })}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default ContactSection