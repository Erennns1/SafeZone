import { useEffect, useState } from 'react'
import { watchReports } from '../services/recentReports.js'
import FlagButton from './FlagButton.jsx'
import './ReportList.css'

function ReportList({ streetId }) {
  const [reports, setReports] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    return watchReports(streetId, setReports, () => setFailed(true))
  }, [streetId])

  return (
    <section className="street-reports">
      <h3>Recent reports</h3>
      {failed ? (
        <p role="alert">Could not load reports. Refresh the page to try again.</p>
      ) : !reports ? (
        <p role="status">Loading reports...</p>
      ) : reports.length === 0 ? (
        <p>No reports yet.</p>
      ) : (
        <ul className="rows">
          {reports.map(({ id, userName, text, createdAt }) => {
            const date = createdAt?.toDate?.()
            return (
              <li key={id}>
                <strong>{typeof userName === 'string' && userName.trim() || 'Anonymous'}</strong>
                {date && <time dateTime={date.toISOString()}>{date.toLocaleString('en-GB')}</time>}
                <p>{text}</p>
                <FlagButton reportId={id} />
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default ReportList
