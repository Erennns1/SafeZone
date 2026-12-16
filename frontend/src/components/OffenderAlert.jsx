import { useEffect, useState } from 'react'
import { getOffendersByStreet } from '../services/offenders.js'

// Box on the street page that says whether registered offenders live on this street.
// Owner: Serkan. All records are fictional demo data (team plan, section 0):
// no names, no photos, no house numbers.
function OffenderAlert({ streetId }) {
  const [offenders, setOffenders] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    getOffendersByStreet(streetId).then(
      (result) => {
        if (active) setOffenders(result)
      },
      () => {
        if (active) setLoadFailed(true)
      },
    )

    return () => {
      active = false
    }
  }, [streetId])

  if (loadFailed) {
    return <p className="offender-alert">Could not load offender records. Refresh the page to try again.</p>
  }

  if (offenders === null) {
    return <p className="offender-alert">Checking offender records...</p>
  }

  const count = offenders.length

  return (
    <div className={count > 0 ? 'offender-alert warning' : 'offender-alert clear'}>
      {count > 0 ? (
        <strong>
          ⚠ {count} registered {count === 1 ? 'offender' : 'offenders'} on this street
        </strong>
      ) : (
        <strong>No registered offenders on this street.</strong>
      )}
      {count > 0 && (
        <ul className="offender-list">
          {offenders.map(({ id, caseCode, offenseType, convictionYear }) => (
            <li key={id}>
              {caseCode} · {offenseType} · {convictionYear}
            </li>
          ))}
        </ul>
      )}
      <p className="demo-note">Demo data — all records are fictional.</p>
    </div>
  )
}

export default OffenderAlert
