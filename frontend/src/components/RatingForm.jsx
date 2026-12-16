import { useState } from 'react'

// The 4 things people rate. key = field name in Firestore (see the team plan, section 4).
// For every criterion 1 = bad and 5 = good ("noise": 5 = quiet).
const CRITERIA = [
  { key: 'safety', label: 'Safety' },
  { key: 'lighting', label: 'Lighting' },
  { key: 'noise', label: 'Quietness' },
  { key: 'cleanliness', label: 'Cleanliness' },
]

const STARS = [1, 2, 3, 4, 5]

// Form to rate a street from 1 to 5 stars on each criterion. Owner: Serkan.
function RatingForm({ streetId }) {
  // { safety: 4, lighting: 2, ... } — a criterion is missing until it is picked.
  const [scores, setScores] = useState({})

  const allPicked = CRITERIA.every(({ key }) => scores[key])

  function pickScore(key, value) {
    setScores({ ...scores, [key]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    console.log('Rating for', streetId, scores)
  }

  return (
    <form className="rating-form" onSubmit={handleSubmit}>
      <h3>Rate this street</h3>
      {CRITERIA.map(({ key, label }) => (
        <div className="rating-row" key={key}>
          <span className="rating-label">{label}</span>
          <div className="stars">
            {STARS.map((value) => (
              <button
                type="button"
                key={value}
                className={value <= (scores[key] || 0) ? 'star filled' : 'star'}
                onClick={() => pickScore(key, value)}
                aria-label={`${label}: ${value} out of 5`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
      ))}
      <button type="submit" className="submit-button" disabled={!allPicked}>
        Submit
      </button>
    </form>
  )
}

export default RatingForm
