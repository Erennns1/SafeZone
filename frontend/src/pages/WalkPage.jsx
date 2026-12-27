import { useEffect, useRef, useState } from 'react'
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
  const request = useRef(null)

  useEffect(() => () => request.current?.abort(), [])

  function changeStop(setId, id) {
    request.current?.abort()
    setId(id)
    setWalk(null)
    setLoading(false)
    setFailed(false)
  }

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
    request.current?.abort()
    request.current = new AbortController()
    const { signal } = request.current
    const from = streets.find(({ id }) => id === fromId)
    const to = streets.find(({ id }) => id === toId)
    const stop = pickStop(from, to, streets)
    setLoading(true)
    setFailed(false)
    setWalk(null)
    try {
      const shortest = await getWalk([from, to], signal)
      if (signal.aborted) return
      setWalk({ from, to, shortest })
      if (stop) {
        await wait(1000) // the route service allows 1 request a second
        if (signal.aborted) return
        const better = await getWalk([from, stop, to], signal)
        if (!signal.aborted) setWalk({ from, to, stop, shortest, better })
      }
    } catch (err) {
      if (signal.aborted) return
      console.error(err)
      setFailed(true)
    } finally {
      if (!signal.aborted) setLoading(false)
    }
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
          <StreetSelect label="From" streets={streets} value={fromId} onChange={(id) => changeStop(setFromId, id)} />
          <StreetSelect label="To" streets={streets} value={toId} onChange={(id) => changeStop(setToId, id)} />
        </div>
        <button
          type="submit"
          className="submit-button"
          disabled={loading || !fromId || !toId || fromId === toId}
        >
          {loading ? 'Finding the way...' : 'Show the way'}
        </button>
      </form>

      {failed && <p role="alert">{walk ? 'Could not load the alternative route.' : 'Could not find the way. Please try again.'}</p>}
      {walk && (
        <div className="walks" role="status">
          {walk.better && (
            <p className="walk better">
              <strong>Better rated way</strong>
              {walk.better.minutes} min · {walk.better.km} km
              <small>
                Goes through {walk.stop.name}, rated {walk.stop.avgScore.toFixed(1)} out of 5
                from {walk.stop.ratingCount} {walk.stop.ratingCount === 1 ? 'rating' : 'ratings'}
              </small>
            </p>
          )}
          <p className="walk">
            <strong>Shortest way</strong>
            {walk.shortest.minutes} min · {walk.shortest.km} km
          </p>
          {!loading && !failed && !walk.better && <p>There is no well rated street on this way yet.</p>}
        </div>
      )}
      <p className="demo-note">
        Most ratings are sample data. They cannot guarantee a safe route. Routes by OSRM and FOSSGIS, map data
        by OpenStreetMap.
      </p>
    </div>
  )
}

export default WalkPage
