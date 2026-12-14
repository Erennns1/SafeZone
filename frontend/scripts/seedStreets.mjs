import { doc, getDocFromServer, runTransaction, terminate } from 'firebase/firestore'
import { db } from '../src/firebase.js'
import { streets } from '../src/data/streets.js'

const initialScores = {
  avgScore: 0,
  avgSafety: 0,
  avgLighting: 0,
  avgNoise: 0,
  avgCleanliness: 0,
  ratingCount: 0,
}

try {
  const references = streets.map(({ id }) => doc(db, 'streets', id))
  const addedCount = await runTransaction(db, async (transaction) => {
    const snapshots = await Promise.all(references.map((reference) => transaction.get(reference)))
    let added = 0

    for (const [index, snapshot] of snapshots.entries()) {
      // Preserve existing addresses and ratings if the seed is run again.
      if (snapshot.exists()) continue

      transaction.set(references[index], { ...streets[index], ...initialScores })
      added += 1
    }

    return added
  })

  const example = await getDocFromServer(doc(db, 'streets', 'ferhadija'))
  if (!example.exists()) throw new Error('Could not verify streets/ferhadija')

  console.log(`Added ${addedCount} streets and kept ${streets.length - addedCount} existing streets.`)
  console.log(`Verified streets/${example.id}: ${example.get('name')}`)
} catch (error) {
  console.error('Street seed could not be completed and verified:', error)
  process.exitCode = 1
} finally {
  await terminate(db)
}
