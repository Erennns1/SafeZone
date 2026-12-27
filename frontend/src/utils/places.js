// Where does a report belong when someone clicks on the map? Owner: Serkan.
// Every street has a circle around its dot. A click inside a circle belongs to that street.
// Outside all of them the report gets a new circle, an "area", and later reports join it.
export const RADIUS = 150 // meters

// Around Sarajevo, so nobody adds an area in another city.
const CITY = { south: 43.8, north: 43.92, west: 18.25, east: 18.48 }

// Good enough for one city.
export function metersBetween(a, b) {
  const north = (a.lat - b.lat) * 111320
  const east = (a.lng - b.lng) * 111320 * Math.cos((a.lat * Math.PI) / 180)
  return Math.hypot(north, east)
}

function inCity({ lat, lng }) {
  return lat >= CITY.south && lat <= CITY.north && lng >= CITY.west && lng <= CITY.east
}

function nearest(point, places) {
  return places
    .map((place) => ({ ...place, meters: metersBetween(point, place) }))
    .sort((a, b) => a.meters - b.meters)[0]
}

// The center of an area is in its id: "area_43.861_18.402". So we need no new collection.
// 3 decimals is a grid of about 100 m: the center never points at a single house.
function newArea({ lat, lng }) {
  return readArea(`area_${lat.toFixed(3)}_${lng.toFixed(3)}`)
}

// Returns { id, lat, lng }, or null when the id is not an area in Sarajevo.
export function readArea(id) {
  const match = /^area_(\d{2}\.\d{3})_(\d{2}\.\d{3})$/.exec(id)
  if (!match) return null
  const area = { id, lat: Number(match[1]), lng: Number(match[2]) }
  return inCity(area) ? area : null
}

// The place for a click: { type: 'street' | 'area' | 'new', id, lat, lng }, or null outside the city.
// A street wins from an area. When circles overlap, the nearest center wins.
export function findPlace(point, streets, areas) {
  const street = nearest(point, streets)
  if (street?.meters <= RADIUS) return { ...street, type: 'street' }
  const area = nearest(point, areas)
  if (area?.meters <= RADIUS) return { ...area, type: 'area' }
  const created = inCity(point) && newArea(point)
  return created ? { ...created, type: 'new' } : null
}

// An area has no name of its own: "Near Vrazova", or "1.8 km from Vrazova" when that is not near.
export function areaName(area, streets) {
  const street = nearest(area, streets)
  if (!street) return 'Area'
  return street.meters <= 500 ? `Near ${street.name}` : `${(street.meters / 1000).toFixed(1)} km from ${street.name}`
}

// The page of a street or an area.
export function placePath(id) {
  return `/${readArea(id) ? 'area' : 'street'}/${encodeURIComponent(id)}`
}

// Reports in areas → one item for each area: { id, lat, lng, reportCount }.
// Hidden reports do not count, so an area with only hidden reports leaves the map.
export function areasFromReports(reports) {
  const areas = new Map()
  for (const { streetId, flagged } of reports) {
    const area = readArea(streetId)
    if (!area || flagged !== false) continue
    const reportCount = (areas.get(streetId)?.reportCount ?? 0) + 1
    areas.set(streetId, { ...area, reportCount })
  }
  return [...areas.values()]
}
