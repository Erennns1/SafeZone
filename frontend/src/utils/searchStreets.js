const MAX_RESULTS = 5

// "Džemala Bijedića" → "dzemala bijedica", so people can search without č, ć, š, ž, đ.
function normalize(text) {
  return text
    .toLowerCase()
    .replaceAll('đ', 'd') // đ is its own letter, normalize() does not split it
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Returns up to 5 streets whose name matches the text. Owner: Serkan.
// The id is searched too: Maršala Tita has the id "titova-ulica", its everyday name.
export function searchStreets(streets, text) {
  const wanted = normalize(text)
  if (!wanted) return []
  return streets
    .filter(({ id, name }) => normalize(name).includes(wanted) || normalize(id).includes(wanted))
    .slice(0, MAX_RESULTS)
}
