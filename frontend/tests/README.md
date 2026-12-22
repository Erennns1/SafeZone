# Map and street checks

Run `npm test` from `frontend` after installing dependencies. The six Node tests use local fixtures and do not read or write Firestore. Run `npm run lint` and `npm run build` separately.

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

## Before the demo

- The legacy rating `ratings/ferhadija_test-user` was still present during the check. The Firebase owner should remove it and verify Ferhadija's stored rating count and averages. Deleting the rating alone does not refresh stored averages.
- Verify authenticated writes and flagging against the deployed rules with approved test data. The isolated checks do not cover those permissions.
- Vite reported a bundle size warning. The production build completed.
