import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../firebase.js'
import { areasFromReports } from '../utils/places.js'

// The areas people made by reporting outside our streets, live. Owner: Serkan.
// Asks only for reports whose streetId starts with "area_".
// Returns a function that stops listening.
export function watchAreas(onAreas, onError) {
  const reports = query(
    collection(db, 'reports'),
    where('streetId', '>=', 'area_'),
    where('streetId', '<', 'area_~'),
  )
  return onSnapshot(
    reports,
    (snapshot) => onAreas(areasFromReports(snapshot.docs.map((report) => report.data()))),
    onError,
  )
}
