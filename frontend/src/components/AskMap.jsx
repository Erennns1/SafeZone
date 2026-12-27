import { useEffect, useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { lowScores } from '../utils/averages.js'

const EXAMPLES = ['Where should I rent a flat?', 'A quiet and clean street', 'How do I rate a street?']

// Chat with the AI guide. When it talks about streets, the map flies to them.
// The messages are kept in HomePage, so they are still there after you open a street and close it.
function AskMap() {
  const { streets, chat, setChat, setHighlight } = useOutletContext()
  const [question, setQuestion] = useState('')
  const [waitingFor, setWaitingFor] = useState('') // the question the AI is answering now
  const [failed, setFailed] = useState(false)
  const messages = useRef(null)

  // Shows the streets of the last answer on the map.
  useEffect(() => {
    setHighlight(chat.at(-1) ?? null)
    return () => setHighlight(null)
  }, [chat, setHighlight])

  // Keeps the newest message in view.
  useEffect(() => {
    messages.current.scrollTop = messages.current.scrollHeight
  }, [chat, waitingFor])

  // Loads the AI code when someone is about to ask, so the first answer comes sooner.
  function getReady() {
    import('../services/ai.js').catch(console.error)
  }

  async function ask(text) {
    setQuestion('')
    setWaitingFor(text)
    setFailed(false)
    try {
      const { askGuide } = await import('../services/ai.js')
      setChat([...chat, await askGuide(text, streets, chat)])
    } catch (err) {
      console.error(err)
      setFailed(true)
      setQuestion(text)
    }
    setWaitingFor('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    ask(question.trim())
  }

  const busy = waitingFor !== '' || streets.length === 0

  return (
    <section className="ask-map" onPointerEnter={getReady} onFocus={getReady}>
      <h3>Ask the guide</h3>
      <div className="chat" ref={messages} role="log">
        {chat.map((message, index) => (
          <div key={index}>
            <p className="chat-question">{message.question}</p>
            <div className="chat-answer">
              <p>{message.text}</p>
              {message.streets.map(({ id, name }) => (
                <Link key={id} to={`/street/${encodeURIComponent(id)}`} className="sign mini-sign">
                  {name}
                </Link>
              ))}
              {/* Straight from the ratings, because the AI sometimes forgets a low score. */}
              {message.streets.filter((street) => lowScores(street).length > 0).map((street) => (
                <p key={street.id} className="low-scores">
                  Low scores for {street.name}: {lowScores(street).join(', ')}
                </p>
              ))}
              {/* For families. The AI never gets the demo records, so this line comes from our own data. */}
              {message.streets.filter(({ offenderCount }) => offenderCount > 0).map(({ id, name, offenderCount }) => (
                <p key={id} className="demo-records">
                  {name}: {offenderCount} fictional offender {offenderCount === 1 ? 'record' : 'records'} (demo data)
                </p>
              ))}
            </div>
          </div>
        ))}
        {waitingFor && <p className="chat-question">{waitingFor}</p>}
        {waitingFor && <p className="chat-answer chat-dots" aria-label="Writing an answer"><i /><i /><i /></p>}
      </div>

      {chat.length === 0 && !waitingFor && (
        <div className="chat-examples">
          {EXAMPLES.map((example) => (
            <button key={example} type="button" className="nav-button" disabled={busy} onClick={() => ask(example)}>
              {example}
            </button>
          ))}
        </div>
      )}
      {failed && <p role="alert">The guide is not available right now. Please try again in a minute.</p>}

      <form onSubmit={handleSubmit}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about streets in Sarajevo"
          aria-label="Your question"
          maxLength={200}
        />
        <button type="submit" className="submit-button" disabled={busy || !question.trim()}>Ask</button>
      </form>
      {chat.length > 0 && (
        <p className="demo-note">
          Written by AI from the ratings and reports. It can be wrong.{' '}
          <button type="button" className="link-button" onClick={() => setChat([])}>Clear chat</button>
        </p>
      )}
    </section>
  )
}

export default AskMap
