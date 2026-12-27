import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase.js'
import { average, streetAverages } from '../utils/averages.js'

// Saves one person's rating of one street. Owner: Serkan.
// The document id is "{streetId}_{userId}", so if the same person rates the
// same street again, the old rating is replaced: one rating per person per street.
export async function saveRating(streetId, userId, { safety, lighting, noise, cleanliness, night }) {
  await setDoc(doc(db, 'ratings', `${streetId}_${userId}`), {
    streetId,
    userId,
    safety,
    lighting,
    noise,
    cleanliness,
    night,
    createdAt: serverTimestamp(),
  })
  await updateStreetAverages(streetId)
}

// The rating this person gave this street before, or null.
export async function getMyRating(streetId, userId) {
  const snapshot = await getDoc(doc(db, 'ratings', `${streetId}_${userId}`))
  return snapshot.exists() ? snapshot.data() : null
}

// Reads every rating of a street and saves the new averages on the street.
// It never touches offenderCount: offender records do not change the score.
// Streets without a document have nothing to save, see allStreets in utils/streetLocation.js.
export async function updateStreetAverages(streetId) {
  const street = await getDoc(doc(db, 'streets', streetId))
  if (!street.exists()) return

  const snapshot = await getDocs(query(collection(db, 'ratings'), where('streetId', '==', streetId)))
  const ratings = snapshot.docs.map((rating) => rating.data())
  if (ratings.length === 0) return

  await updateDoc(doc(db, 'streets', streetId), streetAverages(ratings))
}

// Live "after dark" score of a street: { average, count }. It is not part of avgScore.
// Ratings from before we asked this question have no night score, so they are left out.
export function watchNightScore(streetId, onScore) {
  return onSnapshot(
    query(collection(db, 'ratings'), where('streetId', '==', streetId)),
    (snapshot) => {
      const scores = snapshot.docs.map((rating) => rating.data().night).filter((night) => night >= 1 && night <= 5)
      onScore({ average: average(scores), count: scores.length })
    },
    console.error,
  )
}
