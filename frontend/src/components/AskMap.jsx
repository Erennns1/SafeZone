import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'

// Ask for a street in your own words. The AI picks streets and the map flies to them.
// The answer is kept in HomePage, so it is still there after you open a street and close it.
function AskMap() {
  const { streets, answer, setAnswer, setHighlight } = useOutletContext()
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setHighlight(answer && { streets: answer.streets })
    return () => setHighlight(null)
  }, [answer, setHighlight])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setFailed(false)
    setAnswer(null)
    try {
      // The AI code is downloaded only when someone asks something.
      const { askAboutStreets } = await import('../services/ai.js')
      setAnswer(await askAboutStreets(question, streets))
    } catch (err) {
      console.error(err)
      setFailed(true)
    }
    setLoading(false)
  }

  return (
    <section className="ask-map">
      <h3>Ask the map</h3>
      <form onSubmit={handleSubmit}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="A quiet street with good lighting"
          aria-label="Your question"
          maxLength={200}
        />
        <button type="submit" className="submit-button" disabled={loading || !question.trim() || streets.length === 0}>
          {loading ? 'Looking...' : 'Ask'}
        </button>
      </form>
      {failed && <p role="alert">The AI is not available right now.</p>}
      {answer && (
        <div className="ask-answer" role="status">
          <p>{answer.text}</p>
          {answer.streets.map(({ id, name }) => (
            <Link key={id} to={`/street/${encodeURIComponent(id)}`} className="sign mini-sign">
              {name}
            </Link>
          ))}
          <p className="demo-note">Written by AI from the ratings. It can be wrong.</p>
          <button type="button" className="nav-button" onClick={() => setAnswer(null)}>Clear</button>
        </div>
      )}
    </section>
  )
}

export default AskMap
