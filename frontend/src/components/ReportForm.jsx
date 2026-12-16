import { useState } from 'react'

const MIN_LENGTH = 10
const MAX_LENGTH = 500

// Form to write a short text report about a street. Owner: Serkan.
function ReportForm({ streetId }) {
  const [text, setText] = useState('')

  const length = text.trim().length
  const isValid = length >= MIN_LENGTH && length <= MAX_LENGTH

  function handleSubmit(event) {
    event.preventDefault()
    console.log('Report for', streetId, text.trim())
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <h3>Write a report</h3>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={MAX_LENGTH}
        rows={4}
        placeholder="What is this street like? For example: dark at night, busy, clean..."
      />
      <div className="report-info">
        <span className="hint">Describe the street, not people. Do not name or accuse anyone.</span>
        <span className={isValid ? 'counter' : 'counter invalid'}>
          {length}/{MAX_LENGTH}
        </span>
      </div>
      <button type="submit" className="submit-button" disabled={!isValid}>
        Submit
      </button>
    </form>
  )
}

export default ReportForm
