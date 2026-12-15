import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { db } from '../firebase.js'

export async function getStreets() {
  const snapshot = await getDocs(collection(db, 'streets'))
  return snapshot.docs.map((street) => ({ ...street.data(), id: street.id }))
}

export async function getStreet(id) {
  const street = await getDoc(doc(db, 'streets', id))
  return street.exists() ? { ...street.data(), id: street.id } : null
}
