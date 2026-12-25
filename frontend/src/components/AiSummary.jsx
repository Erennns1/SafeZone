import { useState } from 'react'

// Button that asks the AI for a short summary of the ratings and reports of a street.
function AiSummary({ street }) {
  const [summary, setSummary] = useState(null) // { text, reportCount }
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleClick() {
    setLoading(true)
    setFailed(false)
    try {
      // The AI code is downloaded only when someone presses the button.
      const { summarizeStreet } = await import('../services/ai.js')
      setSummary(await summarizeStreet(street))
    } catch (err) {
      console.error(err)
      setFailed(true)
    }
    setLoading(false)
  }

  return (
    <section className="ai-summary">
      <button type="button" className="nav-button" onClick={handleClick} disabled={loading}>
        {loading ? 'Reading ratings and reports...' : 'Summarize with AI'}
      </button>
      {summary && <p>{summary.text}</p>}
      {summary && (
        <p className="demo-note">
          Written by AI. Ratings: {street.ratingCount ?? 0}, reports: {summary.reportCount}. It can be wrong.
        </p>
      )}
      {failed && <p role="alert">The AI is not available right now.</p>}
    </section>
  )
}

export default AiSummary
