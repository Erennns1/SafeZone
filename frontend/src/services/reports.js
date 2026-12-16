import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

// Saves a text report about a street. Owner: Serkan.
// user = the logged in Firebase user (we use user.uid and user.displayName).
// New reports start with flagged: false; a flagged report is hidden from the list.
export async function addReport(streetId, user, text) {
  await addDoc(collection(db, 'reports'), {
    streetId,
    userId: user.uid,
    userName: user.displayName || 'Anonymous',
    text,
    createdAt: serverTimestamp(),
    flagged: false,
  })
}
