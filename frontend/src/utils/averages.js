// Turns all ratings of one street into the numbers we save on the street.
// The night score is not part of the average, see watchNightScore in services/ratings.js.
export function streetAverages(ratings) {
  const safety = average(ratings.map((rating) => rating.safety))
  const lighting = average(ratings.map((rating) => rating.lighting))
  const noise = average(ratings.map((rating) => rating.noise))
  const cleanliness = average(ratings.map((rating) => rating.cleanliness))

  return {
    avgScore: oneDecimal(average([safety, lighting, noise, cleanliness])),
    avgSafety: oneDecimal(safety),
    avgLighting: oneDecimal(lighting),
    avgNoise: oneDecimal(noise),
    avgCleanliness: oneDecimal(cleanliness),
    ratingCount: ratings.length,
  }
}

export function average(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length
}

function oneDecimal(number) {
  return Math.round(number * 10) / 10
}
