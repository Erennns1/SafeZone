// Checks firestore.rules on a local copy of Firestore. It never touches the real database.
// Needs Java and firebase-tools. Run it with: npm run test:rules
import { readFileSync } from 'node:fs'
import test, { after, before, beforeEach } from 'node:test'
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing'
import { deleteDoc, doc, getDoc, setDoc, setLogLevel, updateDoc } from 'firebase/firestore'

setLogLevel('error') // the refused writes below are expected, so do not print a warning for each

const street = {
  name: 'Telali', offenderCount: 0, ratingCount: 0,
  avgScore: 0, avgSafety: 0, avgLighting: 0, avgNoise: 0, avgCleanliness: 0,
}
const rating = { streetId: 'telali', userId: 'ana', safety: 4, lighting: 5, noise: 3, cleanliness: 4, night: 3 }
const report = { streetId: 'telali', userId: 'ana', userName: 'Ana', text: 'The lights are broken.', flagged: false }

let env, ana, ben, guest

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-safezone',
    firestore: { rules: readFileSync('../firestore.rules', 'utf8') },
  })
  ana = env.authenticatedContext('ana').firestore()
  ben = env.authenticatedContext('ben').firestore()
  guest = env.unauthenticatedContext().firestore()
})

// Every test starts with the same small database.
beforeEach(async () => {
  await env.clearFirestore()
  await env.withSecurityRulesDisabled(async (admin) => {
    const db = admin.firestore()
    await setDoc(doc(db, 'streets/telali'), street)
    await setDoc(doc(db, 'reports/r1'), report)
    await setDoc(doc(db, 'users/ana'), { email: 'ana@example.com' })
    await setDoc(doc(db, 'offenders/o1'), { streetId: 'telali', isDemo: true })
  })
})

after(() => env.cleanup())

test('guests can read the map data but cannot write', async () => {
  for (const path of ['streets/telali', 'reports/r1', 'offenders/o1']) {
    await assertSucceeds(getDoc(doc(guest, path)))
  }
  await assertFails(setDoc(doc(guest, 'ratings/telali_ana'), rating))
  await assertFails(setDoc(doc(guest, 'reports/r2'), report))
})

test('you can rate a street once, and only as yourself', async () => {
  await assertSucceeds(setDoc(doc(ana, 'ratings/telali_ana'), rating))
  await assertSucceeds(setDoc(doc(ana, 'ratings/telali_ana'), { ...rating, safety: 2 }))
  await assertFails(setDoc(doc(ana, 'ratings/telali_ana_again'), rating))
  await assertFails(setDoc(doc(ben, 'ratings/telali_ana'), rating))
  await assertFails(deleteDoc(doc(ana, 'ratings/telali_ana')))
})

test('scores must be whole numbers from 1 to 5', async () => {
  for (const safety of [0, 6, 4.5, '4', null]) {
    await assertFails(setDoc(doc(ana, 'ratings/telali_ana'), { ...rating, safety }))
  }
  await assertFails(setDoc(doc(ana, 'ratings/telali_ana'), { ...rating, night: 9 }))
})

test('reports need 10 to 500 characters and your own user id', async () => {
  await assertSucceeds(setDoc(doc(ana, 'reports/r2'), report))
  await assertFails(setDoc(doc(ana, 'reports/r3'), { ...report, text: 'Too short' }))
  await assertFails(setDoc(doc(ana, 'reports/r3'), { ...report, text: 'a'.repeat(501) }))
  await assertFails(setDoc(doc(ben, 'reports/r3'), report))
})

test('anyone logged in can flag a report, but not unflag or rewrite it', async () => {
  await assertFails(updateDoc(doc(guest, 'reports/r1'), { flagged: true }))
  await assertFails(updateDoc(doc(ben, 'reports/r1'), { text: 'Something else here' }))
  await assertSucceeds(updateDoc(doc(ben, 'reports/r1'), { flagged: true }))
  await assertFails(updateDoc(doc(ben, 'reports/r1'), { flagged: false }))
})

test('users can update the averages of a street and nothing else', async () => {
  await assertSucceeds(updateDoc(doc(ana, 'streets/telali'), { avgScore: 4, avgSafety: 4, ratingCount: 1 }))
  await assertFails(updateDoc(doc(guest, 'streets/telali'), { avgScore: 4 }))
  await assertFails(updateDoc(doc(ana, 'streets/telali'), { avgScore: 9 }))
  await assertFails(updateDoc(doc(ana, 'streets/telali'), { name: 'Other' }))
  await assertFails(updateDoc(doc(ana, 'streets/telali'), { offenderCount: 5 }))
})

test('nobody can add offender records, and profiles are private', async () => {
  await assertFails(setDoc(doc(ana, 'offenders/o2'), { streetId: 'telali' }))
  await assertSucceeds(getDoc(doc(ana, 'users/ana')))
  await assertFails(getDoc(doc(ben, 'users/ana')))
  await assertFails(getDoc(doc(guest, 'users/ana')))
})
