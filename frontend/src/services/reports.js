import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// Saves a text report about a street. Owner: Serkan.
// streetId can also be the id of an area, see utils/places.js.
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

// Marks a report as inappropriate, which hides it from the street page.
// The Firestore rules let any logged in user flag a report, but nobody can unflag it.
export async function flagReport(reportId) {
  await updateDoc(doc(db, 'reports', reportId), { flagged: true })
}
