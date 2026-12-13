import Marquee from '../components/moving/Marquee'
import { contact, contactPage, email, footer } from '../content/site'

export default function ContactPage() {
  const rows = [{ label: 'Email', href: `mailto:${email}`, value: email }, ...footer.map((f) => ({ ...f, value: f.href.replace(/^https:\/\//, '') }))]
  return (
    <>
      <section id="contact" className="hero contact-hero" data-shape="4" aria-labelledby="page-title">
        <div className="wrap">
          <h1 id="page-title">
            <span className="line">
              <span className="li">{contact.line1}</span>
            </span>{' '}
            <span className="line">
              <span className="li">
                {contact.line2} <span className="acc">{contact.accent}</span>
              </span>
            </span>
          </h1>
          <p className="lead rv">{contactPage.lead}</p>
          <div className="cta rv">
            <a className="btn p mail magnetic" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
      </section>

      <section data-shape="4" className="rows-section" aria-label="Find me elsewhere">
        <div className="wrap">
          <ul className="rows">
            {rows.map((r) => (
              <li key={r.label}>
                <a className="row-link" href={r.href} {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="r-label">{r.label}</span>
                  <span className="r-value">{r.value}</span>
                  <span className="r-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="stack-strip big" aria-label="Email">
        <Marquee items={[email, "Let's build something smart"]} variant="outline" label="Email" duration={28} reverse />
      </div>
    </>
  )
}
