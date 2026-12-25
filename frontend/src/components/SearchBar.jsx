import { useState } from 'react'
import { searchStreets } from '../utils/searchStreets.js'
import { areaLabel } from '../utils/streetLocation.js'
import './SearchBar.css'

// Search box above the map. Owner: Serkan.
// onSelect gets the street the user picked, so the map can fly to it.
function SearchBar({ streets, onSelect }) {
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)

  const results = searchStreets(streets, text)

  function handleSelect(street) {
    setText(street.name)
    setOpen(false)
    onSelect(street)
  }

  // Enter picks the first suggestion.
  function handleSubmit(event) {
    event.preventDefault()
    if (results.length > 0) handleSelect(results[0])
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          setOpen(true)
        }}
        placeholder="Search for a street..."
        aria-label="Search for a street"
        autoComplete="off"
      />
      {open && results.length > 0 && (
        <ul>
          {results.map((street) => (
            <li key={street.id}>
              <button type="button" onClick={() => handleSelect(street)}>
                <span>
                  {street.name} <small>{areaLabel(street)}</small>
                </span>
                {street.offenderCount > 0 && (
                  <span
                    className="search-offenders"
                    title={`Demo data: ${street.offenderCount} fictional offender records`}
                  >
                    ● {street.offenderCount} demo
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && streets.length > 0 && text.trim() && results.length === 0 && <p>No street found.</p>}
    </form>
  )
}

export default SearchBar
