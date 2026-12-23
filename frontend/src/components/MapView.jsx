import { useEffect, useState } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import { Link, useLocation } from 'react-router'
import 'leaflet/dist/leaflet.css'
import MapLegend from './MapLegend.jsx'
import { demoRing, safetyBand, unrated } from './mapColors.js'

// Center of Sarajevo
const SARAJEVO_CENTER = [43.8563, 18.4131]
const FAR_ZOOM = 11 // the map starts here and flies closer
const CITY_ZOOM = 13
const STREET_ZOOM = 17

// Moves the map to the open street, or to the whole city. Must be inside MapContainer.
// location.key is new on every visit, so picking the same street again also moves the map.
function FlyToStreet({ lat, lng }) {
  const map = useMap()
  const { key } = useLocation()

  useEffect(() => {
    map.invalidateSize() // the street panel changes the width of the map
    if (lat && lng) {
      map.closePopup()
      map.flyTo([lat, lng], STREET_ZOOM)
    } else {
      map.flyTo(SARAJEVO_CENTER, CITY_ZOOM)
    }
  }, [map, lat, lng, key])

  return null
}

function MapView({ streets, loadFailed, streetId }) {
  const [familyMode, setFamilyMode] = useState(true)

  const openStreet = streets.find(({ id }) => id === streetId)

  return (
    <div className="street-map">
      <MapContainer center={SARAJEVO_CENTER} zoom={FAR_ZOOM} className="map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FlyToStreet lat={openStreet?.lat} lng={openStreet?.lng} />
        {streets.map(({ id, name, neighborhood, lat, lng, avgScore, avgSafety, ratingCount, offenderCount }) => {
          const band = safetyBand(avgSafety, ratingCount)
          const highlight = familyMode && offenderCount > 0
          return (
            <CircleMarker
              key={id}
              center={[lat, lng]}
              radius={id === streetId ? 12 : 7}
              pathOptions={{
                color: highlight ? demoRing : '#ffffff',
                weight: highlight ? 4 : 2,
                fillColor: band.color,
                fillOpacity: 1,
              }}
            >
              {id === streetId && (
                <Tooltip permanent direction="top" offset={[0, -14]} className="sign mini-sign">
                  {name}
                </Tooltip>
              )}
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
