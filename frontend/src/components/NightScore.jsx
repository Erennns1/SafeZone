import { useEffect, useState } from 'react'
import { watchNightScore } from '../services/ratings.js'

// How a street feels after dark. Shown next to the daytime safety score.
function NightScore({ street }) {
  const [night, setNight] = useState(null) // { average, count }

  useEffect(() => watchNightScore(street.id, setNight), [street.id])

  if (!night?.count) return null

  return (
    <div className="day-night">
      <p><small>Safety by day</small> {street.avgSafety.toFixed(1)}</p>
      <p><small>After dark ({night.count})</small> {night.average.toFixed(1)}</p>
    </div>
  )
}

export default NightScore
