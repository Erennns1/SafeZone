import { streets } from '../data/streets.js'
import { streetAverages } from './averages.js'

// Old documents use neighborhood for the municipality. Share the reviewed
// point across live updates, one-time reads, route planning and both maps.
const locations = new Map(streets.map(street => [street.id, street]))

export function withLocation(record) {
  const location = locations.get(record.id)
  if (!location) return record
  const { neighborhood, municipality, approximateArea, lat, lng, name } = location
  return { ...record, lat, lng, name, neighborhood, municipality, approximateArea }
}

// Only the first 25 streets have a document in Firestore, and the rules let nobody add one.
// The other streets come from data/streets.js, with averages worked out from their ratings.
// A street that gets a document later simply uses it.
export function allStreets(records, ratings) {
  const saved = new Set(records.map(({ id }) => id))
  const others = streets.filter(({ id }) => !saved.has(id)).map((street) => ({
    ...street,
    offenderCount: 0,
    ...streetAverages(ratings.filter(({ streetId }) => streetId === street.id)),
  }))
  return [...records.map(withLocation), ...others]
}

export function areaLabel({ neighborhood, municipality, approximateArea }) {
  const area = approximateArea ? `Near ${neighborhood}` : neighborhood
  return [area, municipality].filter(Boolean).join(' · ')
}
