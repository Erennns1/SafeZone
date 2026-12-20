import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../firebase.js'

// Sort locally for the demo so the street query needs no composite index.
export function recentReports(reports) {
  return reports
    .filter(({ flagged, text }) => flagged === false && typeof text === 'string' && text.trim())
    .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0))
    .slice(0, 10)
}

export function watchReports(streetId, onChange, onError) {
  const reports = query(collection(db, 'reports'), where('streetId', '==', streetId))
  return onSnapshot(reports, (snapshot) => {
    const rows = snapshot.docs.map((doc) => ({ ...doc.data({ serverTimestamps: 'estimate' }), id: doc.id }))
    onChange(recentReports(rows))
  }, onError)
}
