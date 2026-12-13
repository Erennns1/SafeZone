import { Link } from 'react-router'

// Shown for any unknown URL. Owner: Eren.
function NotFoundPage() {
  return (
    <div className="page">
      <h2>Page not found</h2>
      <p>
        <Link to="/">Back to the map</Link>
      </p>
    </div>
  )
}

export default NotFoundPage
