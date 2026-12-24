# Map and street checks

Run `npm test` from `frontend` after installing dependencies. The nine Node tests use local fixtures and do not read or write Firestore. `npm run test:rules` runs seven tests for `firestore.rules` on a local Firestore. Run `npm run lint` and `npm run build` separately.

## Browser checks on 22 December 2026

Tested the production build of `820fe36` in Chrome as a guest with read-only Firestore access.

| Check | Result |
| --- | --- |
| Open the map at 1366×800, 375×812 and 320×640 | The legend fit at all three sizes. Family mode switched the purple outline count from 7 to 0 and back to 7. |
| Open each marker | All 25 popup names, neighborhoods, detail links and fictional record counts matched the fixtures. |
| Search for `titova`, an unknown name and `dzemala` | The alias matched, the unknown name showed an empty state and selecting Džemala Bijedića zoomed to level 17. |
| Visit all 25 street routes at 375px | Names, demo counts, four score rows and guest login prompts passed. No horizontal overflow. |
| Visit a missing street and return to the map | The missing street message appeared and all 25 markers returned. |

## Isolated form checks

Used a local signed-in test identity and in-memory data in Chrome at 320px. Rating all four categories 4 and then 2 kept one rating and updated the bars from 80% to 40%. The report form blocked a short message. A valid report appeared in the list and disappeared after flagging.

## Follow-up on 23 December 2026

- The deployed JS and CSS matched the production build of `f42a9be`. Night mode persisted when opening a street page. The signed-out profile route redirected to login.
- Firestore no longer returned `ratings/ferhadija_test-user` or ratings and reports by `test-user`. Ferhadija had zero ratings and a zero average.
- At 320×640 the zoom-out control covered the popup close button. To reproduce, search for `titova`, select Maršala Tita, then open its marker. After the local padding fix, the street name, Details link and close button were accessible at 320×640, 375×812 and 1280×850. Family mode showed seven rings when enabled and none when disabled.
- The build passes with the updated warning threshold. The main JS bundle remains about 1 MB before compression.

## Before the demo

- Rate a street and write a report on the live site once. The rules tests use a local copy, not the live site.
