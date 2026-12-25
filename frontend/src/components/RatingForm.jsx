import { useEffect, useState } from 'react'
import { getMyRating, saveRating } from '../services/ratings.js'

// The things people rate. key = field name in Firestore (see the team plan, section 4).
// For every criterion 1 = bad and 5 = good ("noise": 5 = quiet).
const CRITERIA = [
  { key: 'safety', label: 'Safety by day' },
  { key: 'lighting', label: 'Lighting' },
  { key: 'noise', label: 'Quietness' },
  { key: 'cleanliness', label: 'Cleanliness' },
  { key: 'night', label: 'Safety after dark' },
]

const STARS = [1, 2, 3, 4, 5]

// Form to rate a street from 1 to 5 stars on each criterion. Owner: Serkan.
// user = the logged in Firebase user. The page shows the new averages by itself (watchStreets).
function RatingForm({ streetId, user }) {
  // { safety: 4, lighting: 2, ... } — a criterion is missing until it is picked.
  const [scores, setScores] = useState({})
  const [hasRated, setHasRated] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Fills in the stars this person gave before, so they can change just one of them.
  // If this fails the form just starts empty.
  useEffect(() => {
    let active = true

    getMyRating(streetId, user.uid).then((rating) => {
      if (!active || !rating) return
      const saved = {}
      for (const { key } of CRITERIA) {
        if (rating[key]) saved[key] = rating[key] // older ratings have no night score
      }
      setScores((picked) => ({ ...saved, ...picked })) // keeps stars picked while loading
      setHasRated(true)
    }, console.error)

    return () => {
      active = false
    }
  }, [streetId, user.uid])

  const allPicked = CRITERIA.every(({ key }) => scores[key])

  function pickScore(key, value) {
    setScores((picked) => ({ ...picked, [key]: value }))
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')
    try {
      await saveRating(streetId, user.uid, scores)
      setMessage('Thanks! Your rating was saved.')
      setHasRated(true)
    } catch (err) {
      console.error(err)
      setError('Could not save your rating. Please try again.')
    }
    setSaving(false)
  }

  return (
    <form className="rating-form" onSubmit={handleSubmit}>
      <h3>{hasRated ? 'Your rating' : 'Rate this street'}</h3>
      {hasRated && <span className="hint">Change the stars to update your rating.</span>}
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
      {message && <p className="form-success">{message}</p>}
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="submit-button" disabled={!allPicked || saving}>
        {saving ? 'Saving...' : hasRated ? 'Update' : 'Submit'}
      </button>
    </form>
  )
}

export default RatingForm
