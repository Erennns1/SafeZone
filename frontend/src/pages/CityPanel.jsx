import { Link, useOutletContext } from 'react-router'
import AskMap from '../components/AskMap.jsx'
import CountUp from '../components/CountUp.jsx'
import { safetyBand } from '../components/mapColors.js'
import { areaLabel } from '../utils/streetLocation.js'

// Panel next to the map when no street is open: totals and the best rated streets.
function CityPanel() {
  const { streets } = useOutletContext()

  const rated = streets.filter(({ ratingCount }) => ratingCount > 0)
  const totalRatings = rated.reduce((sum, { ratingCount }) => sum + ratingCount, 0)
  const best = [...rated].sort((a, b) => b.avgScore - a.avgScore).slice(0, 5)

  return (
    <div className="page street-page city-panel">
      <div className="street-city">
        <div className="sign street-sign">
          <p>Bosnia and Herzegovina</p>
          <h2>Sarajevo</h2>
        </div>
      </div>

      <p>
        Explore Sarajevo streets and compare lighting, quietness, cleanliness and safety scores.
        <strong> Most ratings are sample data entered by our team for this demo.</strong>
      </p>
      <p>
        Something to report? Click that spot on the map, also when it is not one of our streets.
      </p>
      <div className="city-numbers">
        <p><strong><CountUp value={streets.length} /></strong> streets</p>
        <p><strong><CountUp value={rated.length} /></strong> rated</p>
        <p><strong><CountUp value={totalRatings} /></strong> {totalRatings === 1 ? 'rating' : 'ratings'}</p>
      </div>

      <AskMap />
      <p className="city-tools">
        <Link to="/walk" className="nav-button">Plan a walk</Link>
        <Link to="/compare" className="nav-button">Compare streets</Link>
      </p>

      <h3>Best rated streets</h3>
      {best.length === 0 && <p>No ratings yet. Open a street and be the first.</p>}
      <ol className="best-streets">
        {best.map((street) => (
          <li key={street.id}>
            <Link to={`/street/${encodeURIComponent(street.id)}`}>
              <i aria-hidden="true" style={{ background: safetyBand(street.avgSafety, street.ratingCount).color }} />
              <span>
                {street.name} <small>{areaLabel(street)}</small>
              </span>
              <strong>{street.avgScore.toFixed(1)}</strong>
            </Link>
          </li>
        ))}
      </ol>
      <p className="city-hint">Pick a dot on the map or search for a street to see its details.</p>
    </div>
  )
}

export default CityPanel
