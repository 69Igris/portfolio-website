import { contact, email } from '../content/site'

export default function Contact() {
  return (
    <section id="contact" data-shape="4" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">
          {contact.line1}
          <br />
          {contact.line2} <span className="acc">{contact.accent}</span>
        </h2>
        <p className="lead">{contact.lead}</p>
        <div className="cta">
          <a className="btn p mail magnetic" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
      </div>
    </section>
  )
}
