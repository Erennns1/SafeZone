// Turns all ratings of one street into the numbers we save on the street.
// The night score is not part of the average, see watchNightScore in services/ratings.js.
export function streetAverages(ratings) {
  if (ratings.length === 0) {
    return { avgScore: 0, avgSafety: 0, avgLighting: 0, avgNoise: 0, avgCleanliness: 0, ratingCount: 0 }
  }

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

// The scores of a street below 3, as text: ['lighting 2 / 5'].
export function lowScores({ avgSafety, avgLighting, avgNoise, avgCleanliness }) {
  const scores = { safety: avgSafety, lighting: avgLighting, quietness: avgNoise, cleanliness: avgCleanliness }
  return Object.keys(scores)
    .filter((name) => scores[name] > 0 && scores[name] < 3)
    .map((name) => `${name} ${scores[name]} / 5`)
}

export function average(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length
}

function oneDecimal(number) {
  return Math.round(number * 10) / 10
}

// How many streets have ratings right now. The guide gets these numbers, so it never has to count.
export function ratingCoverage(streets) {
  const rated = streets.filter(({ ratingCount }) => ratingCount > 0)
  return {
    streets: streets.length,
    ratedStreets: rated.length,
    unratedStreets: streets.length - rated.length,
    ratings: rated.reduce((sum, { ratingCount }) => sum + ratingCount, 0),
  }
}
