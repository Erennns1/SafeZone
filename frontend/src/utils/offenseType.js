import { offenders } from '../data/offenders.js'

// The published rules let nobody change the offender documents in Firestore, so the crime
// comes from data/offenders.js. Same idea as withLocation for the street locations.
const offenseTypes = new Map(offenders.map(({ id, offenseType }) => [id, offenseType]))

export function withOffenseType(record) {
  return { ...record, offenseType: offenseTypes.get(record.id) ?? record.offenseType }
}
