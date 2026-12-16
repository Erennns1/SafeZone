import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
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
}
