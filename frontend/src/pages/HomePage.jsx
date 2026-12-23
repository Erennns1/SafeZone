import { Outlet, useNavigate, useParams } from 'react-router'
import MapView from '../components/MapView.jsx'
import SearchBar from '../components/SearchBar.jsx'

// Home page: the search bar and the Sarajevo map.
// When a street is open, its page (StreetPage) shows in the Outlet, next to the map.
// Owner: Yavuz. Search bar: Serkan.
function HomePage() {
  const { streetId } = useParams()
  const navigate = useNavigate()

  return (
    <div className={streetId ? 'home with-street' : 'home'}>
      <Outlet />
      <div className="home-map">
        <SearchBar onSelect={(street) => navigate(`/street/${encodeURIComponent(street.id)}`)} />
        <MapView streetId={streetId} />
      </div>
    </div>
  )
}

export default HomePage
