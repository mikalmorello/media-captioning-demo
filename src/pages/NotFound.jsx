import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <main id="maincontent" className="main main--padded">
      <h1>Page not found</h1>
      <p><Link to="/">Back to platforms</Link></p>
    </main>
  )
}
