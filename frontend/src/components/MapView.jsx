import { useEffect } from 'react'
import { Circle, CircleMarker, MapContainer, Pane, Polyline, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import { Link, useLocation, useNavigate } from 'react-router'
import 'leaflet/dist/leaflet.css'
import ReportSpot from './ReportSpot.jsx'
import { demoRing, safetyBand, unrated } from './mapColors.js'
import { areaName, placePath, RADIUS, readArea } from '../utils/places.js'
import { areaLabel } from '../utils/streetLocation.js'

// Center of Sarajevo
const SARAJEVO_CENTER = [43.8563, 18.4131]
const FAR_ZOOM = 11 // the map starts here and flies closer
const CITY_ZOOM = 13
const STREET_ZOOM = 17
const AREA_ZOOM = 16 // shows the whole circle

// Moves the map to the open street or area, to what a panel highlights, or to the whole city.
// Must be inside MapContainer.
// location.key is new on every visit, so picking the same street again also moves the map.
function FlyToStreet({ lat, lng, zoom, highlight }) {
  const map = useMap()
  const { key } = useLocation()

  useEffect(() => {
    map.invalidateSize() // the street panel changes the width of the map
    if (lat && lng) {
      map.closePopup()
      map.flyTo([lat, lng], zoom)
    } else if (highlight?.streets.length > 0) {
      map.closePopup()
      const points = highlight.better ?? highlight.shortest ?? highlight.streets
      map.flyToBounds(points, { padding: [70, 70], maxZoom: 16 })
    } else {
      map.flyTo(SARAJEVO_CENTER, CITY_ZOOM)
    }
  }, [map, lat, lng, zoom, highlight, key])

  return null
}

function MapView({ streets, areas, loadFailed, streetId, areaId, familyMode, highlight }) {
  const navigate = useNavigate()
  const openStreet = streets.find(({ id }) => id === streetId)
  const openArea = areaId ? readArea(areaId) : null
  const openPlace = openStreet ?? openArea
  // A new area is not in the list until its first report is saved, but it is open already.
  const isNewArea = openArea && !areas.some(({ id }) => id === areaId)
  const shownAreas = isNewArea ? [...areas, { ...openArea, reportCount: 0 }] : areas
  // The big dots with a sign. The other dots fade when a panel highlights something.
  const picked = openStreet ? [openStreet.id] : (highlight?.streets.map(({ id }) => id) ?? [])
  const fade = !openStreet && picked.length > 0

  return (
    <div className="street-map">
      <MapContainer center={SARAJEVO_CENTER} zoom={FAR_ZOOM} className="map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FlyToStreet
          lat={openPlace?.lat}
          lng={openPlace?.lng}
          zoom={openArea ? AREA_ZOOM : STREET_ZOOM}
          highlight={highlight}
        />
        {/* Walking routes, in their own layer below the street dots (those are at 400). */}
        <Pane name="walks" style={{ zIndex: 390 }}>
          {highlight?.shortest && (
            <Polyline positions={highlight.shortest} interactive={false} className="walk-line" />
          )}
          {highlight?.better && (
            <Polyline positions={highlight.better} interactive={false} className="walk-line better" />
          )}
        </Pane>
        {/* Places outside our streets where people wrote reports. */}
        {shownAreas.map(({ id, lat, lng, reportCount }) => (
          <Circle
            key={id}
            center={[lat, lng]}
            radius={RADIUS}
            bubblingMouseEvents={false} // the click opens the area, not a new report
            className={id === areaId ? 'area-circle open' : 'area-circle'}
            eventHandlers={{ click: () => navigate(placePath(id)) }}
          >
            <Tooltip direction="top">
              {areaName({ lat, lng }, streets)}: {reportCount} {reportCount === 1 ? 'report' : 'reports'}
            </Tooltip>
          </Circle>
        ))}
        <ReportSpot streets={streets} areas={areas} />
        {streets.map((street) => {
          const { id, name, lat, lng, avgScore, avgSafety, ratingCount, offenderCount } = street
          const band = safetyBand(avgSafety, ratingCount)
          const isPicked = picked.includes(id)
          const demo = familyMode && offenderCount > 0
          return (
            <CircleMarker
              key={`${id}-${ratingCount}`} // a new rating makes a new dot, so it lights up again
              center={[lat, lng]}
              radius={isPicked ? 12 : 7}
              pathOptions={{
                color: demo ? demoRing : '#ffffff',
                weight: demo ? 4 : 2,
                fillColor: band.color,
                opacity: fade && !isPicked ? 0.3 : 1,
                fillOpacity: fade && !isPicked ? 0.3 : 1,
              }}
            >
              {isPicked && (
                <Tooltip permanent direction="top" offset={[0, -14]} className="sign mini-sign">
                  {name}
                </Tooltip>
              )}
              {/* Keep popups clear of search, zoom controls and the mobile legend. */}
              <Popup autoPanPaddingTopLeft={[8, 84]} autoPanPaddingBottomRight={[8, 174]}>
                <strong className="sign mini-sign">{name}</strong>
                <div>{areaLabel(street)}</div>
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
                <Link to={`/street/${encodeURIComponent(id)}`} state={{ showDetails: true }}>Details</Link>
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
    </div>
  )
}

export default MapView
