import './ScoreBars.css'

const criteria = [
  ['avgSafety', 'Safety'],
  ['avgLighting', 'Lighting'],
  ['avgNoise', 'Quietness'],
  ['avgCleanliness', 'Cleanliness'],
]

function ScoreBars({ street }) {
  return (
    <section className="street-scores">
      <h3>Ratings by category</h3>
      {criteria.map(([field, label]) => {
        const value = street[field]
        const rated = street.ratingCount > 0 && Number.isFinite(value) && value >= 1 && value <= 5
        return (
          <div className="street-score" key={field}>
            <span>{label}</span>
            <div className="score-track" aria-hidden="true">
              <div style={{ width: rated ? `${value * 20}%` : '0%' }} />
            </div>
            <span>{rated ? `${value.toFixed(1)} / 5` : 'Unrated'}</span>
          </div>
        )
      })}
    </section>
  )
}

export default ScoreBars
