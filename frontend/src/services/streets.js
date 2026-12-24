import { collection, getDocs, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase.js'

export async function getStreets() {
  const snapshot = await getDocs(collection(db, 'streets'))
  return snapshot.docs.map((street) => ({ ...street.data(), id: street.id }))
}

// Like getStreets, but live: onStreets runs again every time a street changes in Firestore.
// Returns a function that stops listening.
export function watchStreets(onStreets, onError) {
  return onSnapshot(
    collection(db, 'streets'),
    (snapshot) => onStreets(snapshot.docs.map((street) => ({ ...street.data(), id: street.id }))),
    onError,
  )
}
