import { useEffect } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import { criteria } from '../components/criteria.js'
import StreetSelect from '../components/StreetSelect.jsx'

// Panel that puts two streets side by side. The streets are in the address
// (/compare?a=telali&b=titova-ulica), so the comparison can be shared as a link.
function ComparePage() {
  const { streets, setHighlight } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const a = streets.find(({ id }) => id === params.get('a'))
  const b = streets.find(({ id }) => id === params.get('b'))

  // Shows both streets on the map.
  useEffect(() => {
    setHighlight({ streets: a === b && a ? [a] : [a, b].filter(Boolean) })
    return () => setHighlight(null)
  }, [a, b, setHighlight])

  function pick(key, id) {
    params.set(key, id)
    setParams(params, { replace: true })
  }

  return (
    <div className="page street-page">
      <Link to="/" className="nav-button street-close">Close</Link>
      <div className="street-city">
        <div className="sign street-sign">
          <p>Side by side</p>
          <h2>Compare</h2>
        </div>
      </div>

      <div className="two-selects">
        <StreetSelect label="First street" streets={streets} value={a?.id ?? ''} onChange={(id) => pick('a', id)} />
        <StreetSelect label="Second street" streets={streets} value={b?.id ?? ''} onChange={(id) => pick('b', id)} />
      </div>

      {a && a === b ? (
        <p role="status" className="city-hint">Choose two different streets to compare.</p>
      ) : a && b ? (
        <>
          <CompareRow label="Average" left={a.avgScore} right={b.avgScore} />
          {criteria.map(([field, label]) => (
            <CompareRow key={field} label={label} left={a[field]} right={b[field]} />
          ))}
          <p className="compare-counts">
            <span>Ratings: {a.ratingCount || 0}</span>
            <span>Ratings: {b.ratingCount || 0}</span>
          </p>
        </>
      ) : (
        <p className="city-hint">Pick two streets to compare their scores.</p>
      )}
      <p className="demo-note">Most ratings are sample data for this demo.</p>
    </div>
  )
}

// One line: the first street grows to the left, the second one to the right.
// A street without ratings has 0 here.
function CompareRow({ label, left = 0, right = 0 }) {
  return (
    <div className="compare-row">
      <strong className={left > right ? 'better' : ''}>{left ? left.toFixed(1) : '–'}</strong>
      <div className="score-track flipped"><div style={{ width: `${left * 20}%` }} /></div>
      <span>{label}</span>
      <div className="score-track"><div style={{ width: `${right * 20}%` }} /></div>
      <strong className={right > left ? 'better' : ''}>{right ? right.toFixed(1) : '–'}</strong>
    </div>
  )
}

export default ComparePage
