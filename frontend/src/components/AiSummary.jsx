import { useState } from 'react'

// Button that asks the AI for a short summary of the ratings and reports of a street.
function AiSummary({ street }) {
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleClick() {
    setLoading(true)
    setFailed(false)
    try {
      // The AI code is downloaded only when someone presses the button.
      const { summarizeStreet } = await import('../services/streetSummary.js')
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
      {summary && <p>{summary}</p>}
      {summary && <p className="demo-note">Written by AI from the data on this page. It can be wrong.</p>}
      {failed && <p role="alert">The AI is not available right now.</p>}
    </section>
  )
}

export default AiSummary
