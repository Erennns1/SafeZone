import { Link, useOutletContext, useParams } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { areaLabel } from '../utils/streetLocation.js'
import AiSummary from '../components/AiSummary.jsx'
import CountUp from '../components/CountUp.jsx'
import EmergencyNumbers from '../components/EmergencyNumbers.jsx'
import NightScore from '../components/NightScore.jsx'
import OffenderAlert from '../components/OffenderAlert.jsx'
import RatingForm from '../components/RatingForm.jsx'
import ReportForm from '../components/ReportForm.jsx'
import ReportList from '../components/ReportList.jsx'
import ScoreBars from '../components/ScoreBars.jsx'

// Street panel, shown next to the map. Owner: Yavuz (Dec 18).
// The street comes from HomePage and is live, so a new rating shows here right away.
function StreetDetails({ streetId }) {
  const { user, loading: userLoading } = useAuth()
  const { streets, loadFailed } = useOutletContext()
  const street = streets.find(({ id }) => id === streetId)

  if (loadFailed) {
    return <p role="alert">Could not load the street. Refresh the page to try again.</p>
  }

  if (streets.length === 0) {
    return <p role="status">Loading street...</p>
  }

  if (!street) {
    return <h2>Street not found</h2>
  }

  const { name, avgScore, ratingCount = 0 } = street
  const hasRatings = ratingCount > 0 && Number.isFinite(avgScore)

  return (
    <>
      <div className="street-city">
        <div className="sign street-sign">
          <p>{areaLabel(street)}</p>
          <h2>{name}</h2>
        </div>
      </div>

      {hasRatings ? (
        <>
          <p className="street-score-big">
            <strong><CountUp value={avgScore} decimals={1} /></strong>
            out of 5, from {ratingCount} {ratingCount === 1 ? 'rating' : 'ratings'}
          </p>
          <ScoreBars street={street} />
        </>
      ) : (
        <div className="no-ratings">
          <strong>No ratings yet</strong>
          <p>Be the first to rate this street.</p>
        </div>
      )}
      {hasRatings && <NightScore street={street} />}
      {hasRatings && <AiSummary street={street} />}
      <Link to={`/compare?a=${encodeURIComponent(streetId)}`} className="nav-button compare-link">
        Compare with another street
      </Link>
      <OffenderAlert streetId={streetId} />
      {user && (
        <>
          <RatingForm streetId={streetId} user={user} />
          <ReportForm streetId={streetId} user={user} />
        </>
      )}
      <ReportList streetId={streetId} />
      <EmergencyNumbers />
      {!user && !userLoading && (
        <p>
          <Link to="/login" state={{ from: `/street/${streetId}` }}>Log in</Link> to rate this street or write a report.
        </p>
      )}
    </>
  )
}

function StreetPage() {
  const { streetId } = useParams()

  return (
    <div className="page street-page">
      <Link to="/" className="nav-button street-close">Close</Link>
      <StreetDetails key={streetId} streetId={streetId} />
    </div>
  )
}

export default StreetPage
