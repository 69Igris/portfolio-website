import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

export default function NotFoundPage() {
  return (
    <PageHero shape={2} align="center" title="404." lead="Nothing lives at this address.">
      <Link className="btn p" to="/">
        Back home →
      </Link>
    </PageHero>
  )
}
