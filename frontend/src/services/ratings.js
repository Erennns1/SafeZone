import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Saves one person's rating of one street. Owner: Serkan.
// The document id is "{streetId}_{userId}", so if the same person rates the
// same street again, the old rating is replaced: one rating per person per street.
export async function saveRating(streetId, userId, { safety, lighting, noise, cleanliness }) {
  await setDoc(doc(db, 'ratings', `${streetId}_${userId}`), {
    streetId,
    userId,
    safety,
    lighting,
    noise,
    cleanliness,
    createdAt: serverTimestamp(),
  })
  await updateStreetAverages(streetId)
}

// Reads every rating of a street and saves the new averages on the street.
// It never touches offenderCount: offender records do not change the score.
export async function updateStreetAverages(streetId) {
  const snapshot = await getDocs(query(collection(db, 'ratings'), where('streetId', '==', streetId)))
  const ratings = snapshot.docs.map((rating) => rating.data())
  if (ratings.length === 0) return

  const safety = average(ratings.map((rating) => rating.safety))
  const lighting = average(ratings.map((rating) => rating.lighting))
  const noise = average(ratings.map((rating) => rating.noise))
  const cleanliness = average(ratings.map((rating) => rating.cleanliness))

  await updateDoc(doc(db, 'streets', streetId), {
    avgScore: oneDecimal(average([safety, lighting, noise, cleanliness])),
    avgSafety: oneDecimal(safety),
    avgLighting: oneDecimal(lighting),
    avgNoise: oneDecimal(noise),
    avgCleanliness: oneDecimal(cleanliness),
    ratingCount: ratings.length,
  })
}

function average(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length
}

function oneDecimal(number) {
  return Math.round(number * 10) / 10
}
