import { useEffect, useState } from 'react'
import { Outlet, useNavigate, useParams } from 'react-router'
import MapView from '../components/MapView.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { watchStreets } from '../services/streets.js'

// Home page: a panel on the left, the search bar and the Sarajevo map on the right.
// The panel (Outlet) is CityPanel, or StreetPage when a street is open. See App.jsx.
// The streets are live: when anyone rates a street, the map and the panel change by themselves.
// Owner: Yavuz. Search bar: Serkan.
function HomePage() {
  const { streetId } = useParams()
  const navigate = useNavigate()
  const [streets, setStreets] = useState([])
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => watchStreets(setStreets, () => setLoadFailed(true)), [])

  return (
    <div className={streetId ? 'home with-street' : 'home'}>
      <Outlet context={{ streets, loadFailed }} />
      <div className="home-map">
        <SearchBar
          streets={streets}
          onSelect={(street) => navigate(`/street/${encodeURIComponent(street.id)}`)}
        />
        <MapView streets={streets} loadFailed={loadFailed} streetId={streetId} />
      </div>
    </div>
  )
}

export default HomePage
