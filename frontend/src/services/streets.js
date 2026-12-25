import { collection, getDocs, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase.js'
import { withLocation } from '../utils/streetLocation.js'

function readStreet(document) {
  return withLocation({ ...document.data(), id: document.id })
}

export async function getStreets() {
  const snapshot = await getDocs(collection(db, 'streets'))
  return snapshot.docs.map(readStreet)
}

// Like getStreets, but live: onStreets runs again every time a street changes in Firestore.
// Returns a function that stops listening.
export function watchStreets(onStreets, onError) {
  return onSnapshot(
    collection(db, 'streets'),
    (snapshot) => onStreets(snapshot.docs.map(readStreet)),
    onError,
  )
}
