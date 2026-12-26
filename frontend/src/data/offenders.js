// Fictional demo records associated with streets only. Each code is invented.
// Crimes against children
const CHILD_SEXUAL_ABUSE = 'Child sexual abuse'
const POSSESSION = 'Possession of child sexual abuse material'
const ONLINE_GROOMING = 'Online grooming of a minor'
// Other crimes
const SEXUAL_ASSAULT = 'Sexual assault'
const DOMESTIC_VIOLENCE = 'Domestic violence'
const STALKING = 'Stalking'
const ASSAULT = 'Assault'
const ROBBERY = 'Robbery'
const BURGLARY = 'Burglary'
const DRUG_DEALING = 'Drug dealing'

export const offenders = [
  { id: 'demo-001', streetId: 'ferhadija', caseCode: 'DEMO-001', offenseType: CHILD_SEXUAL_ABUSE, convictionYear: 2017, isDemo: true },
  { id: 'demo-002', streetId: 'ferhadija', caseCode: 'DEMO-002', offenseType: ROBBERY, convictionYear: 2024, isDemo: true },
  { id: 'demo-003', streetId: 'titova-ulica', caseCode: 'DEMO-003', offenseType: ONLINE_GROOMING, convictionYear: 2015, isDemo: true },
  { id: 'demo-004', streetId: 'titova-ulica', caseCode: 'DEMO-004', offenseType: ASSAULT, convictionYear: 2022, isDemo: true },
  { id: 'demo-005', streetId: 'titova-ulica', caseCode: 'DEMO-005', offenseType: BURGLARY, convictionYear: 2013, isDemo: true },
  { id: 'demo-006', streetId: 'titova-ulica', caseCode: 'DEMO-006', offenseType: DRUG_DEALING, convictionYear: 2020, isDemo: true },
  { id: 'demo-007', streetId: 'zmaja-od-bosne', caseCode: 'DEMO-007', offenseType: CHILD_SEXUAL_ABUSE, convictionYear: 2011, isDemo: true },
  { id: 'demo-008', streetId: 'zmaja-od-bosne', caseCode: 'DEMO-008', offenseType: SEXUAL_ASSAULT, convictionYear: 2018, isDemo: true },
  { id: 'demo-009', streetId: 'zmaja-od-bosne', caseCode: 'DEMO-009', offenseType: STALKING, convictionYear: 2025, isDemo: true },
  { id: 'demo-010', streetId: 'lozionicka', caseCode: 'DEMO-010', offenseType: BURGLARY, convictionYear: 2016, isDemo: true },
  { id: 'demo-011', streetId: 'lozionicka', caseCode: 'DEMO-011', offenseType: POSSESSION, convictionYear: 2023, isDemo: true },
  { id: 'demo-012', streetId: 'dzemala-bijedica', caseCode: 'DEMO-012', offenseType: ONLINE_GROOMING, convictionYear: 2014, isDemo: true },
  { id: 'demo-013', streetId: 'dzemala-bijedica', caseCode: 'DEMO-013', offenseType: DOMESTIC_VIOLENCE, convictionYear: 2021, isDemo: true },
  { id: 'demo-014', streetId: 'dzemala-bijedica', caseCode: 'DEMO-014', offenseType: ROBBERY, convictionYear: 2012, isDemo: true },
  { id: 'demo-015', streetId: 'mala-aleja', caseCode: 'DEMO-015', offenseType: DRUG_DEALING, convictionYear: 2019, isDemo: true },
  { id: 'demo-016', streetId: 'mala-aleja', caseCode: 'DEMO-016', offenseType: CHILD_SEXUAL_ABUSE, convictionYear: 2010, isDemo: true },
  { id: 'demo-017', streetId: 'hrasnicka-cesta', caseCode: 'DEMO-017', offenseType: ASSAULT, convictionYear: 2017, isDemo: true },
  { id: 'demo-018', streetId: 'hrasnicka-cesta', caseCode: 'DEMO-018', offenseType: BURGLARY, convictionYear: 2024, isDemo: true },
]
