import { useState } from 'react'
import { Circle, Popup, useMapEvents } from 'react-leaflet'
import { Link } from 'react-router'
import { LEGEND_HEIGHT } from './legendHeight.js'
import { areaName, findPlace, placePath, RADIUS } from '../utils/places.js'

// Click on the map to write a report there. Owner: Serkan.
// Shows the circle the report will belong to: a street, an area, or a new area.
// Must be inside MapContainer. A click on a street dot does not come here.
function ReportSpot({ streets, areas }) {
  const [point, setPoint] = useState(null)
  useMapEvents({ click: ({ latlng }) => setPoint(latlng) })

  if (!point || streets.length === 0) return null

  const place = findPlace(point, streets, areas)
  const texts = {
    street: 'This spot belongs to this street.',
    area: 'This spot belongs to an area with reports.',
    new: 'None of our streets is here. Your report starts a new area.',
  }

  return (
    <>
      {place && (
        <Circle center={[place.lat, place.lng]} radius={RADIUS} interactive={false} className="report-circle" />
      )}
      <Popup
        key={`${point.lat},${point.lng}`}
        position={point}
        maxWidth={220} // on a phone it fits next to the zoom and 3D buttons
        autoPanPaddingTopLeft={[8, 84]}
        autoPanPaddingBottomRight={[72, LEGEND_HEIGHT]}
        eventHandlers={{ remove: () => setPoint((now) => (now === point ? null : now)) }}
      >
        {place ? (
          <>
            <strong className="sign mini-sign">
              {place.type === 'street' ? place.name : areaName(place, streets)}
            </strong>
            <div>{texts[place.type]}</div>
            {place.type === 'area' && (
              <div>
                <Link to={placePath(place.id)} state={{ showDetails: true }}>See the reports</Link>
              </div>
            )}
            <Link to={placePath(place.id)} state={{ showDetails: true, writeReport: true }}>
              Write a report here
            </Link>
          </>
        ) : (
          'SafeZone only covers Sarajevo.'
        )}
      </Popup>
    </>
  )
}

export default ReportSpot
