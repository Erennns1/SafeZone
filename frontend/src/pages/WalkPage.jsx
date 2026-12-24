import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import StreetSelect from '../components/StreetSelect.jsx'
import { getWalk } from '../services/walk.js'
import { pickStop } from '../utils/pickStop.js'

const wait = (ms) => new Promise((done) => setTimeout(done, ms))

// Panel that plans a walk: the shortest way, and a way through a well rated street.
function WalkPage() {
  const { streets, setHighlight } = useOutletContext()
  const [fromId, setFromId] = useState('')
  const [toId, setToId] = useState('')
  const [walk, setWalk] = useState(null) // { from, to, stop, shortest, better }
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  // Draws the walk on the map.
  useEffect(() => {
    if (!walk) return
    const { from, to, stop, shortest, better } = walk
    setHighlight({
      streets: better ? [from, stop, to] : [from, to],
      shortest: shortest.points,
      better: better?.points,
    })
    return () => setHighlight(null)
  }, [walk, setHighlight])

  async function handleSubmit(event) {
    event.preventDefault()
    const from = streets.find(({ id }) => id === fromId)
    const to = streets.find(({ id }) => id === toId)
    const stop = pickStop(from, to, streets)
    setLoading(true)
    setFailed(false)
    setWalk(null)
    try {
      const shortest = await getWalk([from, to])
      setWalk({ from, to, shortest })
      if (stop) {
        await wait(1000) // the route service allows 1 request a second
        setWalk({ from, to, stop, shortest, better: await getWalk([from, stop, to]) })
      }
    } catch (err) {
      console.error(err)
      setFailed(true)
    }
    setLoading(false)
  }

  return (
    <div className="page street-page">
      <Link to="/" className="nav-button street-close">Close</Link>
      <div className="street-city">
        <div className="sign street-sign">
          <p>From street to street</p>
          <h2>Plan a walk</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="two-selects">
          <StreetSelect label="From" streets={streets} value={fromId} onChange={setFromId} />
          <StreetSelect label="To" streets={streets} value={toId} onChange={setToId} />
        </div>
        <button
          type="submit"
          className="submit-button"
          disabled={loading || !fromId || !toId || fromId === toId}
        >
          {loading ? 'Finding the way...' : 'Show the way'}
        </button>
      </form>

      {failed && <p role="alert">Could not find the way. Please try again.</p>}
      {walk && (
        <div className="walks" role="status">
          {walk.better && (
            <p className="walk better">
              <strong>Better rated way</strong>
              {walk.better.minutes} min · {walk.better.km} km
              <small>
                Goes through {walk.stop.name}, rated {walk.stop.avgScore.toFixed(1)} out of 5
                by {walk.stop.ratingCount} {walk.stop.ratingCount === 1 ? 'person' : 'people'}
              </small>
            </p>
          )}
          <p className="walk">
            <strong>Shortest way</strong>
            {walk.shortest.minutes} min · {walk.shortest.km} km
          </p>
          {!loading && !walk.better && <p>There is no well rated street on this way yet.</p>}
        </div>
      )}
      <p className="demo-note">
        Ratings are opinions, not a promise that a way is safe. Routes by OSRM and FOSSGIS, map data
        by OpenStreetMap.
      </p>
    </div>
  )
}

export default WalkPage
