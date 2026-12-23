import { useState } from 'react'
import { addReport } from '../services/reports.js'

const MIN_LENGTH = 10
const MAX_LENGTH = 500

// Form to write a short text report about a street. Owner: Serkan.
// user = the logged in Firebase user.
function ReportForm({ streetId, user }) {
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const length = text.trim().length
  const isValid = length >= MIN_LENGTH && length <= MAX_LENGTH
  // An empty form is not a mistake yet, so the counter only turns red after typing.
  const showInvalid = length > 0 && !isValid

  function handleChange(event) {
    setText(event.target.value)
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')
    try {
      await addReport(streetId, user, text.trim())
      setText('')
      setMessage('Thanks! Your report was saved.')
    } catch (err) {
      console.error(err)
      setError('Could not save your report. Please try again.')
    }
    setSaving(false)
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <h3>Write a report</h3>
      <textarea
        value={text}
        onChange={handleChange}
        maxLength={MAX_LENGTH}
        rows={4}
        placeholder="What is this street like? For example: dark at night, busy, clean..."
      />
      <div className="report-info">
        <span className="hint">Describe the street, not people. Do not name or accuse anyone.</span>
        <span className={showInvalid ? 'counter invalid' : 'counter'}>
          {length}/{MAX_LENGTH}
        </span>
      </div>
      {message && <p className="form-success">{message}</p>}
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="submit-button" disabled={!isValid || saving}>
        {saving ? 'Saving...' : 'Submit'}
      </button>
    </form>
  )
}

export default ReportForm
