import assert from 'node:assert/strict'
import test from 'node:test'
import { safetyBand, unrated } from '../src/components/mapColors.js'
import { offenders } from '../src/data/offenders.js'
import { streets } from '../src/data/streets.js'
import { recentReports } from '../src/services/recentReports.js'
import { lowScores, streetAverages, ratingCoverage } from '../src/utils/averages.js'
import { withOffenseType } from '../src/utils/offenseType.js'
import { pickStop } from '../src/utils/pickStop.js'
import { areaName, areasFromReports, findPlace, metersBetween, placePath, RADIUS, readArea } from '../src/utils/places.js'
import { searchStreets } from '../src/utils/searchStreets.js'
import { allStreets, areaLabel, withLocation } from '../src/utils/streetLocation.js'

test('legacy records use reviewed map locations without losing community data', () => {
  for (const street of streets) {
    assert.ok(street.municipality && street.neighborhood !== street.municipality)
    const old = { id: street.id, lat: 0, lng: 0, neighborhood: street.municipality, ratingCount: 7, avgSafety: 4, offenderCount: 2 }
    const result = withLocation(old)
    assert.deepEqual(result, { ...old, ...street, approximateArea: street.approximateArea })
    assert.ok(areaLabel(result).endsWith(' · ' + street.municipality))
  }
  const extra = { id: 'new-street', neighborhood: 'Other' }
  assert.equal(withLocation(extra), extra)
  assert.equal(areaLabel(extra), 'Other')
  assert.equal(areaLabel(withLocation({ id: 'butmirska-cesta' })), 'Butmir · Ilidža')
  assert.equal(areaLabel(withLocation({ id: 'hrasnicka-cesta' })), 'Near Lužani · Ilidža')
})

test('every demo street has a unique route and a distinct marker', () => {
  assert.equal(streets.length, 150)
  assert.equal(new Set(streets.map(s => s.id)).size, streets.length)
  assert.equal(new Set(streets.map(s => [s.lat, s.lng].join(','))).size, streets.length)
  for (const street of streets) {
    assert.ok(street.id && street.name && street.neighborhood)
    assert.ok(Number.isFinite(street.lat) && Number.isFinite(street.lng), street.id)
    assert.ok(searchStreets(streets, street.name).includes(street), street.name)
  }
})

test('the 18 fictional records reference seven known streets', () => {
  assert.equal(offenders.length, 18)
  assert.equal(new Set(offenders.map(record => record.streetId)).size, 7)
  for (const record of offenders) {
    assert.equal(record.isDemo, true)
    assert.match(record.caseCode, /^DEMO-\d{3}$/)
    assert.ok(streets.some(street => street.id === record.streetId), record.caseCode)
  }
})

test('the fictional records show different crimes, not only crimes against children', () => {
  const againstChildren = offenders.filter(({ offenseType }) => /child|minor/i.test(offenseType))
  assert.equal(againstChildren.length, 6)
  assert.equal(new Set(offenders.map(({ offenseType }) => offenseType)).size, 10)
  const old = { id: 'demo-002', streetId: 'ferhadija', offenseType: 'Possession of child sexual abuse material' }
  assert.deepEqual(withOffenseType(old), { ...old, offenseType: 'Robbery' })
  const unknown = { id: 'demo-999', offenseType: 'Fraud' }
  assert.deepEqual(withOffenseType(unknown), unknown)
})

test('search handles aliases, case and Bosnian letters without accents', () => {
  assert.equal(searchStreets(streets, ' TITOVA ')[0].name, 'Maršala Tita')
  assert.equal(searchStreets(streets, 'dzemala bijedica')[0].name, 'Džemala Bijedića')
  assert.equal(searchStreets(streets, 'srdana')[0].name, 'Srđana Aleksića')
})

test('search limits results and handles empty or missing queries', () => {
  assert.equal(searchStreets(streets, 'a').length, 5)
  for (const query of ['  ', '---', 'zzzzz']) assert.deepEqual(searchStreets(streets, query), [])
})

test('safety colors change at 3 and 4 and exclude unrated streets', () => {
  for (const [score, min] of [[1, 1], [2.9, 1], [3, 3], [3.9, 3], [4, 4], [5, 4]]) {
    assert.equal(safetyBand(score, 1).min, min)
  }
  for (const score of [undefined, null, 0, 6, NaN]) assert.equal(safetyBand(score, 1), unrated)
  assert.equal(safetyBand(5, 0), unrated)
})

test('reports exclude hidden and blank entries before taking the newest ten', () => {
  const rows = Array.from({ length: 14 }, (_, id) => ({
    id, text: id === 13 ? '  ' : 'Street report', flagged: id === 11,
    createdAt: { toMillis: () => id },
  }))
  assert.deepEqual(recentReports(rows).map(row => row.id), [12, 10, 9, 8, 7, 6, 5, 4, 3, 2])
  assert.deepEqual(recentReports([]), [])
})

test('a walk goes through the best rated street, but only without a big detour', () => {
  const from = { id: 'from', lat: 43.858, lng: 18.41 }
  const to = { id: 'to', lat: 43.858, lng: 18.43 }
  const near = { id: 'near', lat: 43.859, lng: 18.42, ratingCount: 2, avgScore: 3.8, avgSafety: 4 }
  const best = { id: 'best', lat: 43.857, lng: 18.42, ratingCount: 1, avgScore: 4.5, avgSafety: 4 }
  const far = { id: 'far', lat: 43.9, lng: 18.42, ratingCount: 9, avgScore: 5, avgSafety: 5 }
  const low = { id: 'low', lat: 43.858, lng: 18.42, ratingCount: 3, avgScore: 4.6, avgSafety: 2 }
  assert.equal(pickStop(from, to, [from, to, near, best, far, low]), best)
  assert.equal(pickStop(from, to, [from, to, far, low]), undefined)
})

test('street averages use every rating, round to one decimal and ignore the night score', () => {
  const ratings = [
    { safety: 5, lighting: 4, noise: 3, cleanliness: 4, night: 1 },
    { safety: 4, lighting: 4, noise: 2, cleanliness: 5, night: 1 },
    { safety: 4, lighting: 5, noise: 3, cleanliness: 5 },
  ]
  assert.deepEqual(streetAverages(ratings), {
    avgScore: 4,
    avgSafety: 4.3,
    avgLighting: 4.3,
    avgNoise: 2.7,
    avgCleanliness: 4.7,
    ratingCount: 3,
  })
})

test('one rating gives the same scores back', () => {
  const averages = streetAverages([{ safety: 2, lighting: 4, noise: 4, cleanliness: 3 }])
  assert.equal(averages.avgScore, 3.3)
  assert.equal(averages.avgSafety, 2)
  assert.equal(averages.ratingCount, 1)
})

test('low scores list only the rated things below 3', () => {
  assert.deepEqual(lowScores({ avgSafety: 4, avgLighting: 2, avgNoise: 4, avgCleanliness: 4 }), ['lighting 2 / 5'])
  assert.deepEqual(lowScores({ avgSafety: 2.9, avgLighting: 3, avgNoise: 1, avgCleanliness: 5 }), ['safety 2.9 / 5', 'quietness 1 / 5'])
  assert.deepEqual(lowScores({ avgSafety: 0 }), [])
})

test('a click inside a circle belongs to the nearest street', () => {
  for (const street of streets) {
    assert.equal(findPlace(street, streets, []).id, street.id)
    const near = { lat: street.lat + 0.0002, lng: street.lng }
    assert.equal(findPlace(near, streets, []).id, street.id)
  }
  const vrazova = streets.find(({ id }) => id === 'vrazova')
  const inside = { lat: vrazova.lat - 149 / 111320, lng: vrazova.lng }
  const outside = { lat: vrazova.lat - 151 / 111320, lng: vrazova.lng }
  assert.equal(findPlace(inside, streets, []).type, 'street')
  assert.equal(findPlace(outside, streets, []).type, 'new')
})

test('a click outside every circle starts an area, and later clicks join it', () => {
  const few = streets.slice(0, 25)
  const click = { lat: 43.87012, lng: 18.41049 }
  const created = findPlace(click, few, [])
  assert.deepEqual([created.type, created.id], ['new', 'area_43.870_18.410'])
  assert.ok(metersBetween(click, created) <= RADIUS)

  const areas = [readArea(created.id)]
  assert.equal(findPlace({ lat: 43.8708, lng: 18.4108 }, few, areas).id, created.id)
  assert.equal(findPlace({ lat: 43.8708, lng: 18.4108 }, few, areas).type, 'area')
  assert.equal(findPlace({ lat: 43.874, lng: 18.4108 }, few, areas).type, 'new')
  assert.equal(areaName(created, few), '1.1 km from Alipašina')
  assert.equal(areaName(readArea('area_43.859_18.408'), few), 'Near Alipašina')
})

test('areas stay in Sarajevo and never mix with streets', () => {
  assert.equal(findPlace({ lat: 44.5, lng: 18.4 }, streets, []), null)
  for (const id of ['telali', 'area_', 'area_44.500_18.400', 'area_43.87_18.41', 'area_43.870_18.410/x']) {
    assert.equal(readArea(id), null, id)
  }
  assert.equal(placePath('telali'), '/street/telali')
  assert.equal(placePath('area_43.870_18.410'), '/area/area_43.870_18.410')
})

test('areas come from their visible reports', () => {
  const streetId = 'area_43.870_18.410'
  const reports = [
    { streetId, flagged: false },
    { streetId, flagged: false },
    { streetId, flagged: true },
    { streetId: 'area_43.880_18.410', flagged: true },
    { streetId: 'telali', flagged: false },
  ]
  assert.deepEqual(areasFromReports(reports), [{ id: streetId, lat: 43.87, lng: 18.41, reportCount: 2 }])
})

test('streets without a Firestore document get their averages from the ratings', () => {
  const saved = [{ id: 'telali', avgSafety: 4, avgScore: 4, ratingCount: 1, offenderCount: 0 }]
  const ratings = [
    { streetId: 'logavina', safety: 5, lighting: 4, noise: 3, cleanliness: 4 },
    { streetId: 'logavina', safety: 4, lighting: 4, noise: 3, cleanliness: 4 },
    { streetId: 'telali', safety: 1, lighting: 1, noise: 1, cleanliness: 1 },
  ]
  const all = allStreets(saved, ratings)
  const find = (id) => all.find((street) => street.id === id)
  assert.equal(all.length, streets.length)
  assert.deepEqual([find('logavina').avgSafety, find('logavina').ratingCount], [4.5, 2])
  assert.deepEqual([find('sedrenik').avgScore, find('sedrenik').ratingCount], [0, 0])
  assert.equal(find('telali').avgSafety, 4) // a saved document wins
  assert.equal(find('telali').name, 'Telali')
})

test('the streets cover the city without crowding it', () => {
  const added = streets.slice(25)
  for (const street of added) {
    const others = streets.filter((other) => other !== street)
    assert.ok(Math.min(...others.map((other) => metersBetween(street, other))) >= 300, street.name)
  }
  const count = (name) => streets.filter(({ municipality }) => municipality === name).length
  for (const name of ['Stari Grad', 'Centar', 'Novo Sarajevo', 'Novi Grad', 'Ilidža']) {
    assert.ok(count(name) >= 20, name)
  }
})

test('the coverage for the guide follows the current ratings', () => {
  const now = [{ ratingCount: 2 }, { ratingCount: 0 }, { ratingCount: 1 }, {}]
  assert.deepEqual(ratingCoverage(now), { streets: 4, ratedStreets: 2, unratedStreets: 2, ratings: 3 })
  now[1].ratingCount = 1
  assert.deepEqual(ratingCoverage(now), { streets: 4, ratedStreets: 3, unratedStreets: 1, ratings: 4 })
})
