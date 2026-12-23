import { useEffect, useState } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router'
import 'leaflet/dist/leaflet.css'
import { getStreets } from '../services/streets.js'
import MapLegend from './MapLegend.jsx'
import { demoRing, safetyBand, unrated } from './mapColors.js'

// Center of Sarajevo
const SARAJEVO_CENTER = [43.8563, 18.4131]
const DEFAULT_ZOOM = 13
const STREET_ZOOM = 17

// Moves the map to the street picked in the search bar. Must be inside MapContainer.
function FlyToStreet({ street }) {
  const map = useMap()

  useEffect(() => {
    if (street) map.flyTo([street.lat, street.lng], STREET_ZOOM)
  }, [map, street])

  return null
}

function MapView({ focusStreet }) {
  const [streets, setStreets] = useState([])
  const [loadFailed, setLoadFailed] = useState(false)
  const [familyMode, setFamilyMode] = useState(true)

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
    <div className="street-map">
      <MapContainer center={SARAJEVO_CENTER} zoom={DEFAULT_ZOOM} className="map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FlyToStreet street={focusStreet} />
        {streets.map(({ id, name, neighborhood, lat, lng, avgScore, avgSafety, ratingCount, offenderCount }) => {
          const band = safetyBand(avgSafety, ratingCount)
          const highlight = familyMode && offenderCount > 0
          return (
            <CircleMarker
              key={id}
              center={[lat, lng]}
              radius={7}
              pathOptions={{
                color: highlight ? demoRing : '#ffffff',
                weight: highlight ? 4 : 2,
                fillColor: band.color,
                fillOpacity: 1,
              }}
            >
              {/* Keep popups clear of search, zoom controls and the mobile legend. */}
              <Popup autoPanPaddingTopLeft={[8, 84]} autoPanPaddingBottomRight={[8, 174]}>
                <strong className="sign mini-sign">{name}</strong>
                <div>{neighborhood}</div>
                <div>{band === unrated ? 'Safety: unrated' : `Safety: ${avgSafety} / 5`}</div>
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
          )
        })}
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
              background: 'var(--paper)',
            }}
          >
            Could not load street markers. Refresh the page to try again.
          </p>
        )}
      </MapContainer>
      <MapLegend familyMode={familyMode} onFamilyModeChange={setFamilyMode} />
    </div>
  )
}

export default MapView
