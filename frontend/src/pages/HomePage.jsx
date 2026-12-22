import { useState } from 'react'
import MapView from '../components/MapView.jsx'
import SearchBar from '../components/SearchBar.jsx'

// Home page: the search bar and the Sarajevo map.
// Owner: Yavuz. Search bar: Serkan.
function HomePage() {
  const [focusStreet, setFocusStreet] = useState(null)

  // The copy ({ ...street }) makes the map fly again when the same street is picked twice.
  return (
    <div className="home">
      <SearchBar onSelect={(street) => setFocusStreet({ ...street })} />
      <MapView focusStreet={focusStreet} />
    </div>
  )
}

export default HomePage
