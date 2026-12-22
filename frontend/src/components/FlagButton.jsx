import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { flagReport } from '../services/reports.js'
import './FlagButton.css'

// Lets a logged in user hide an inappropriate report. Owner: Serkan.
// ReportList listens to Firestore live, so a flagged report disappears on its own.
function FlagButton({ reportId }) {
  const { user } = useAuth()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  if (!user) return null

  async function handleClick() {
    setSaving(true)
    setError('')
    try {
      await flagReport(reportId)
    } catch (err) {
      console.error(err)
      setError('Could not send. Please try again.')
    }
    setSaving(false)
  }

  return (
    <div className="flag">
      <button type="button" className="flag-button" onClick={handleClick} disabled={saving}>
        Report as inappropriate
      </button>
      {error && <span role="alert">{error}</span>}
    </div>
  )
}

export default FlagButton
