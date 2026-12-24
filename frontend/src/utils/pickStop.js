// Picks a well rated street to walk through between two streets.
// It must not make the way much longer: 1.5 times the straight line at most.
export function pickStop(from, to, streets) {
  const direct = distance(from, to)
  return streets
    .filter(({ id }) => id !== from.id && id !== to.id)
    .filter(({ ratingCount, avgScore, avgSafety }) => ratingCount > 0 && avgScore >= 3.5 && avgSafety >= 3)
    .filter((street) => distance(from, street) + distance(street, to) <= direct * 1.5)
    .sort((a, b) => b.avgScore - a.avgScore)[0]
}

// Good enough for one city: in Sarajevo a degree of longitude is 0.72 of a degree of latitude.
function distance(a, b) {
  return Math.hypot(a.lat - b.lat, (a.lng - b.lng) * 0.72)
}
