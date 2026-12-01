import { footer } from '../content/site'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <nav aria-label="Elsewhere">
          {footer.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </nav>
        <span>© 2026 Aaryan Yadav</span>
      </div>
    </footer>
  )
}
