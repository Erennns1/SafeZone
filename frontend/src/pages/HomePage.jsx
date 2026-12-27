import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate, useParams } from 'react-router'
import MapLegend from '../components/MapLegend.jsx'
import MapView from '../components/MapView.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { watchAreas } from '../services/areas.js'
import { watchStreets } from '../services/streets.js'

// The 3D map is big, so the browser downloads it only when someone presses 3D.
const Map3D = lazy(() => import('../components/Map3D.jsx'))

// Keep the rest of the page mounted if WebGL or the lazy module fails.
class Map3DBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFailure()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

// Home page: a panel on the left, the search bar and the Sarajevo map on the right.
// The panel (Outlet) is CityPanel, StreetPage, AreaPage, ComparePage or WalkPage. See App.jsx.
// The streets are live: when anyone rates a street, the map and the panel change by themselves.
// Owner: Yavuz. Search bar: Serkan.
function HomePage() {
  const { streetId, areaId } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [streets, setStreets] = useState([])
  const [areas, setAreas] = useState([]) // places with reports outside our streets
  const [loadFailed, setLoadFailed] = useState(false)
  const [familyMode, setFamilyMode] = useState(true)
  const [mode, setMode] = useState('2d')
  const show3D = mode === '3d'
  const [chat, setChat] = useState([]) // messages with the AI guide, see AskMap
  // What a panel wants to show on the map: { streets, shortest, better }.
  // The last two are walking routes, so only WalkPage sends them.
  const [highlight, setHighlight] = useState(null)

  useEffect(() => watchStreets(setStreets, () => setLoadFailed(true)), [])
  // Without the areas the rest of the map still works.
  useEffect(() => watchAreas(setAreas, console.error), [])

  // On a phone an open street or area is a sheet over the map. The other panels go under the map.
  let layout = 'home'
  if (streetId || areaId) layout = 'home with-sheet'
  else if (pathname !== '/') layout = 'home with-street'

  return (
    <div className={layout}>
      <Outlet context={{ streets, areas, loadFailed, chat, setChat, setHighlight }} />
      <div className="home-map">
        <SearchBar
          streets={streets}
          onSelect={(street) => navigate(`/street/${encodeURIComponent(street.id)}`)}
        />
        {show3D ? (
          <Map3DBoundary onFailure={() => setMode('fallback')}>
            <Suspense fallback={<p role="status">Loading 3D map...</p>}>
              <Map3D streets={streets} streetId={streetId} familyMode={familyMode} highlight={highlight} />
            </Suspense>
          </Map3DBoundary>
        ) : (
          <MapView
            streets={streets}
            areas={areas}
            loadFailed={loadFailed}
            streetId={streetId}
            areaId={areaId}
            familyMode={familyMode}
            highlight={highlight}
          />
        )}
        {mode === 'fallback' && (
          <div className="map-notice" role="status">
            3D is unavailable. Showing the 2D map.
            <button type="button" className="link-button" onClick={() => setMode('2d')}>Dismiss</button>
          </div>
        )}
        <button type="button" className="nav-button map-button" onClick={() => setMode(show3D ? '2d' : '3d')}>
          {show3D ? '2D' : '3D'}
        </button>
        <MapLegend familyMode={familyMode} onFamilyModeChange={setFamilyMode} />
      </div>
    </div>
  )
}

export default HomePage
