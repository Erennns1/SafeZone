import { collection, getDocs, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase.js'
import { allStreets } from '../utils/streetLocation.js'

const readData = (snapshot) => snapshot.docs.map((document) => ({ ...document.data(), id: document.id }))

export async function getStreets() {
  const [streets, ratings] = await Promise.all([
    getDocs(collection(db, 'streets')),
    getDocs(collection(db, 'ratings')),
  ])
  return allStreets(readData(streets), readData(ratings))
}

// Like getStreets, but live: onStreets runs again every time a street or a rating changes in Firestore.
// Returns a function that stops listening.
export function watchStreets(onStreets, onError) {
  let streets = null
  let ratings = null

  function update() {
    if (streets && ratings) onStreets(allStreets(streets, ratings))
  }

  const stopStreets = onSnapshot(
    collection(db, 'streets'),
    (snapshot) => {
      streets = readData(snapshot)
      update()
    },
    onError,
  )
  const stopRatings = onSnapshot(
    collection(db, 'ratings'),
    (snapshot) => {
      ratings = readData(snapshot)
      update()
    },
    (error) => {
      console.error(error)
      ratings = [] // the first 25 streets still have their saved averages
      update()
    },
  )

  return () => {
    stopStreets()
    stopRatings()
  }
}
