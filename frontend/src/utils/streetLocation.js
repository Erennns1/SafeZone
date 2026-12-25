import { streets } from '../data/streets.js'

// Old documents use neighborhood for the municipality. Share the reviewed
// point across live updates, one-time reads, route planning and both maps.
const locations = new Map(streets.map(street => [street.id, street]))

export function withLocation(record) {
  const location = locations.get(record.id)
  if (!location) return record
  const { neighborhood, municipality, approximateArea, lat, lng, name } = location
  return { ...record, lat, lng, name, neighborhood, municipality, approximateArea }
}

export function areaLabel({ neighborhood, municipality, approximateArea }) {
  const area = approximateArea ? `Near ${neighborhood}` : neighborhood
  return [area, municipality].filter(Boolean).join(' · ')
}
