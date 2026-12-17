import { useEffect, useState } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import { Link } from 'react-router'
import 'leaflet/dist/leaflet.css'
import { getStreets } from '../services/streets.js'

// Center of Sarajevo
const SARAJEVO_CENTER = [43.8563, 18.4131]
const DEFAULT_ZOOM = 13
const STREET_MARKER_COLOR = '#1f3a5f'

function MapView() {
  const [streets, setStreets] = useState([])
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    getStreets().then(
      (result) => {
        if (active) {
          setStreets(result.filter(({ lat, lng }) => Number.isFinite(lat) && Number.isFinite(lng)))
        }
      },
      () => {
        if (active) setLoadFailed(true)
      },
    )

    return () => {
      active = false
    }
  }, [])

  return (
    <MapContainer center={SARAJEVO_CENTER} zoom={DEFAULT_ZOOM} className="map">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {streets.map(({ id, name, neighborhood, lat, lng, avgScore, ratingCount, offenderCount }) => (
        <CircleMarker
          key={id}
          center={[lat, lng]}
          radius={4}
          pathOptions={{ color: STREET_MARKER_COLOR, weight: 1, fillOpacity: 0.85 }}
        >
          <Popup>
            <strong>{name}</strong>
            <div>{neighborhood}</div>
            <div>
              {ratingCount > 0 && Number.isFinite(avgScore)
                ? `Average rating: ${avgScore.toFixed(1)} / 5`
                : 'No ratings yet'}
            </div>
            {offenderCount > 0 && (
              <div className="street-popup-demo">
                Demo data: {offenderCount} fictional offender {offenderCount === 1 ? 'record' : 'records'}
              </div>
            )}
            <Link to={`/street/${encodeURIComponent(id)}`}>Details</Link>
          </Popup>
        </CircleMarker>
      ))}
      {loadFailed && (
        <p
          role="alert"
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 500,
            padding: '8px',
            background: '#fff',
          }}
        >
          Could not load street markers. Refresh the page to try again.
        </p>
      )}
    </MapContainer>
  )
}

export default MapView
