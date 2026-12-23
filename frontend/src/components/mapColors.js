export const safetyBands = [
  { min: 4, label: '4–5', color: '#087851' },
  { min: 3, label: '3 to <4', color: '#d98b00' },
  { min: 1, label: '1 to <3', color: '#c63636' },
]
export const unrated = { label: 'Unrated', color: '#52657a' }
export const demoRing = 'var(--purple)' // from index.css, so night mode can change it

export function safetyBand(score, count) {
  if (!(count > 0) || !Number.isFinite(score) || score > 5) return unrated
  return safetyBands.find(({ min }) => score >= min) ?? unrated
}
