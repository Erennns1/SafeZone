import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { getStreet } from '../services/streets.js'
import OffenderAlert from '../components/OffenderAlert.jsx'
import RatingForm from '../components/RatingForm.jsx'
import ReportForm from '../components/ReportForm.jsx'
import ReportList from '../components/ReportList.jsx'
import ScoreBars from '../components/ScoreBars.jsx'

// Street detail page. Owner: Yavuz (Dec 18).
function StreetDetails({ streetId }) {
  const { user, loading: userLoading } = useAuth()
  const [street, setStreet] = useState(undefined)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    getStreet(streetId).then(
      (result) => {
        if (active) setStreet(result)
      },
      () => {
        if (active) setLoadFailed(true)
      },
    )

    return () => {
      active = false
    }
  }, [streetId])

  // Shows the new averages after a rating. If this fails the page keeps the old ones.
  function refreshStreet() {
    getStreet(streetId).then(setStreet, console.error)
  }

  if (loadFailed) {
    return <p role="alert">Could not load the street. Refresh the page to try again.</p>
  }

  if (street === undefined) {
    return <p role="status">Loading street...</p>
  }

  if (!street) {
    return <h2>Street not found</h2>
  }

  const { name, neighborhood, avgScore, ratingCount = 0 } = street
  const hasRatings = ratingCount > 0 && Number.isFinite(avgScore)

  return (
    <>
      <h2>{name}</h2>
      <OffenderAlert streetId={streetId} />
      <p>Neighborhood: {neighborhood}</p>
      <p>{hasRatings ? `Average rating: ${avgScore.toFixed(1)} / 5` : 'No ratings yet'}</p>
      <p>{ratingCount} {ratingCount === 1 ? 'rating' : 'ratings'}</p>
      <ScoreBars street={street} />

      {user && (
        <>
          <RatingForm streetId={streetId} user={user} onSaved={refreshStreet} />
          <ReportForm streetId={streetId} user={user} />
        </>
      )}
      {!user && !userLoading && (
        <p>
          <Link to="/login" state={{ from: `/street/${streetId}` }}>Log in</Link> to rate this street or write a report.
        </p>
      )}
      <ReportList streetId={streetId} />
    </>
  )
}

function StreetPage() {
  const { streetId } = useParams()

  return (
    <div className="page">
      <Link to="/">Back to map</Link>
      <StreetDetails key={streetId} streetId={streetId} />
    </div>
  )
}

export default StreetPage
