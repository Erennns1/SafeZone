import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

// The panel of a street or an area, next to the map.
// On a phone it is a sheet at the bottom of the map. It starts small, so the map stays visible.
// Tap the handle or swipe it to open and close the sheet. On a computer the handle is hidden.
function StreetSheet({ children }) {
  const { key, state } = useLocation()
  const [sheet, setSheet] = useState(null)
  const touchStart = useRef(0)
  // key is new on every visit, so the next street starts small again.
  // The links in the map popups ask for the open sheet right away.
  const open = sheet?.key === key ? sheet.open : Boolean(state?.showDetails)

  function handleTouchEnd(event) {
    const moved = event.changedTouches[0].clientY - touchStart.current
    if (Math.abs(moved) > 30) setSheet({ key, open: moved < 0 })
  }

  return (
    <div className={open ? 'page street-page street-sheet open' : 'page street-page street-sheet'}>
      <button
        type="button"
        className="sheet-handle"
        onClick={() => setSheet({ key, open: !open })}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientY }}
        onTouchEnd={handleTouchEnd}
      >
        {open ? 'Show the map' : 'Show details'}
      </button>
      <Link to="/" className="nav-button street-close">Close</Link>
      {children}
    </div>
  )
}

export default StreetSheet
