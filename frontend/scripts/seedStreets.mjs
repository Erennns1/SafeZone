import { doc, getDocFromServer, runTransaction, terminate } from 'firebase/firestore'
import { db } from '../src/firebase.js'
import { offenders } from '../src/data/offenders.js'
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
  const offenderCounts = new Map(streets.map(({ id }) => [id, 0]))
  const offenderIds = new Set()
  for (const { id, streetId, caseCode, isDemo } of offenders) {
    if (!offenderCounts.has(streetId) || isDemo !== true || !/^demo-\d{3}$/.test(id)
      || caseCode !== id.toUpperCase() || offenderIds.has(id)) {
      throw new Error(`Invalid demo record: ${id}`)
    }
    offenderIds.add(id)
    offenderCounts.set(streetId, offenderCounts.get(streetId) + 1)
  }

  const streetRefs = streets.map(({ id }) => doc(db, 'streets', id))
  const offenderRefs = offenders.map(({ id }) => doc(db, 'offenders', id))
  const result = await runTransaction(db, async (transaction) => {
    const streetSnapshots = await Promise.all(streetRefs.map((ref) => transaction.get(ref)))
    const offenderSnapshots = await Promise.all(offenderRefs.map((ref) => transaction.get(ref)))
    let addedStreets = 0
    let updatedStreets = 0
    let writtenDemoRecords = 0

    for (const [index, snapshot] of streetSnapshots.entries()) {
      const street = streets[index]
      const { name, municipality, neighborhood, approximateArea = false, lat, lng } = street
      const fields = { name, municipality, neighborhood, approximateArea, lat, lng, offenderCount: offenderCounts.get(street.id) }
      if (!snapshot.exists()) {
        transaction.set(streetRefs[index], { ...street, ...initialScores, ...fields })
        addedStreets += 1
      } else if (Object.entries(fields).some(([key, value]) => snapshot.get(key) !== value)) {
        transaction.update(streetRefs[index], fields)
        updatedStreets += 1
      }
    }

    for (const [index, snapshot] of offenderSnapshots.entries()) {
      const { id, ...record } = offenders[index]
      if (snapshot.exists() && (snapshot.get('isDemo') !== true || snapshot.get('caseCode') !== record.caseCode)) {
        throw new Error(`Existing document is not the expected demo record: ${id}`)
      }
      if (!snapshot.exists() || Object.entries(record).some(([key, value]) => snapshot.get(key) !== value)) {
        transaction.set(offenderRefs[index], record)
        writtenDemoRecords += 1
      }
    }

    return { addedStreets, updatedStreets, writtenDemoRecords }
  })

  const example = await getDocFromServer(doc(db, 'streets', 'ferhadija'))
  if (!example.exists() || example.get('offenderCount') !== offenderCounts.get('ferhadija')) {
    throw new Error('Could not verify the demo count in streets/ferhadija')
  }

  console.log(`Added ${result.addedStreets} streets, updated ${result.updatedStreets} street documents, and wrote ${result.writtenDemoRecords} demo records.`)
  console.log(`Verified streets/${example.id}: ${example.get('offenderCount')} demo records`)
} catch (error) {
  console.error('Street seed could not be completed and verified:', error)
  process.exitCode = 1
} finally {
  await terminate(db)
}
