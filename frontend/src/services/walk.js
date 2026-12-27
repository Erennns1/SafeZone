// Free walking routes from OpenStreetMap data. No key needed, but at most 1 request a second.
const ROUTE_URL = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/'

// Returns the way through the given streets: { points, km, minutes }.
export async function getWalk(streets, signal) {
  const stops = streets.map(({ lat, lng }) => `${lng},${lat}`).join(';')
  const response = await fetch(`${ROUTE_URL}${stops}?overview=full&geometries=geojson`, { signal })
  if (!response.ok) throw new Error(`Route service: ${response.status}`)

  const { routes } = await response.json()
  const { geometry, distance, duration } = routes[0]
  return {
    points: geometry.coordinates.map(([lng, lat]) => [lat, lng]),
    km: (distance / 1000).toFixed(1),
    minutes: Math.round(duration / 60),
  }
}
