import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase.js'
import { withOffenseType } from '../utils/offenseType.js'

export async function getOffendersByStreet(streetId) {
  const records = query(collection(db, 'offenders'), where('streetId', '==', streetId))
  const snapshot = await getDocs(records)
  return snapshot.docs
    .filter((record) => record.get('isDemo') === true)
    .map((record) => withOffenseType({ ...record.data(), id: record.id }))
}
