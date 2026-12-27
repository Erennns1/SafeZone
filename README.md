# SafeZone

**Find safe streets in Sarajevo to stay, rent, or buy a home — based on ratings and reports from local residents.**

SafeZone is a community-driven map of Sarajevo. Residents rate the streets they know and report problems they see, and everyone else can use those ratings to decide where to live, rent, or buy.

**Why?** Only 62% of women in Bosnia and Herzegovina feel safe walking alone at night where they live ([Georgetown WPS Index 2025](https://giwps.georgetown.edu/?p=1976)). In a survey of 213 women in Sarajevo Canton, three in four did not feel safe on public transport or on the way to the stop, and bad lighting was one of the main reasons ([Sarajevo Open Centre, 2023](https://bankwatch.org/wp-content/uploads/2023/12/2023_12_05_Gender-related-issues-in-the-urban-mobility-sector-in-the-Canton-of-Sarajevo-1.pdf)).

**Live demo: https://safezone-38a42.web.app**

> **Demo data:** every registered offender record in this app is fictional and does not refer to real people. Most of the ratings are sample data entered by our team, so they do not say how a street really is. See the [About page](https://safezone-38a42.web.app/about).

![Map of Sarajevo with the answer to a question and two picked streets](docs/screenshots/map.png)

## Features

- 🗺️ **Interactive map** of Sarajevo with 150 streets in all parts of the city, colored by their safety score, plus a legend
- 🏙️ **3D view** of the city with real buildings
- 💬 **Ask the guide**: a chat with AI that picks, describes and compares streets, and the map flies there
- 📱 **Add to home screen**: opens full screen on a phone, like an app
- 🚶 **Plan a walk** between two streets: the shortest way, and one through a well rated street
- ⚖️ **Compare** two streets side by side
- 🔎 **Street search** that works without Bosnian letters (type "dzemala" to find "Džemala Bijedića")
- ⭐ **Street ratings** from 1 to 5 for safety, lighting, quietness and cleanliness (one rating per person per street), plus a separate score for after dark
- 📝 **Reports**: short text reports, newest first. Click any spot on the map: within 150 m of a street the report belongs to that street, anywhere else in Sarajevo it starts a new area
- 📊 **Street detail page** with the average score, a bar for each category, recent reports and an AI summary
- 👨‍👩‍👧 **Family mode**: highlights streets with (fictional) registered offender records (robbery, assault, crimes against children and more) and shows an alert on the street page
- 👤 **User accounts**: sign up, log in, and a profile page with your own ratings and reports
- 🛡️ **Moderation**: any logged in user can hide an inappropriate report
- 🆘 **Emergency numbers** on every street page
- 🔒 **Firestore security rules** so people can only write their own ratings and reports

| Street page | A walk in 3D | About page |
|---|---|---|
| ![Street page with offender alert and category scores](docs/screenshots/street.png) | ![Two walking routes on the 3D map](docs/screenshots/walk.png) | ![About page explaining the demo data](docs/screenshots/about.png) |

## Team

| Name | GitHub | Part |
|---|---|---|
| Eren Çapar | [@Erennns1](https://github.com/Erennns1) | Users & authentication, profile, security rules, demo banner, deploy |
| Yavuz Emre Çelik | [@yavuzemre123](https://github.com/yavuzemre123) | Map & streets, street page, demo offender data, family mode, tests |
| Serkan Canbaloğlu | [@wjfr5ghbmq-creator](https://github.com/wjfr5ghbmq-creator) | Ratings & reports, averages, offender alert, search, moderation |

Work was split **by feature**: each member built their feature end-to-end (data, logic and UI).

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | [React](https://react.dev) + [Vite](https://vite.dev) |
| Map | [Leaflet](https://leafletjs.com) + [OpenStreetMap](https://www.openstreetmap.org) |
| 3D map | [MapLibre GL](https://maplibre.org) + [OpenFreeMap](https://openfreemap.org) |
| Walking routes | [OSRM](https://project-osrm.org), hosted by FOSSGIS |
| AI | Gemini through Firebase AI Logic, protected by App Check |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Hosting | Firebase Hosting |

## Getting Started

Requirements: [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Erennns1/SafeZone.git
cd SafeZone/frontend
npm install
npm run dev
```

Then open http://localhost:5173. No extra setup is needed: the Firebase config is already in `src/firebase.js`. Only the AI buttons do not work on localhost: they need a private App Check debug token in `frontend/.env.local` (`VITE_APPCHECK_DEBUG_TOKEN=...`).

Run the tests from `frontend/`:

```bash
npm test            # search, colors, averages, reports, walks
npm run test:rules  # security rules on a local Firestore (needs Java 21 and firebase-tools)
```

## Deploying

The site runs on Firebase Hosting. From the repo root (needs `npm install -g firebase-tools` and `firebase login`):

```bash
cd frontend && npm run build && cd ..
firebase deploy --only firestore:rules,hosting
```

## Project Structure

```
firestore.rules          # Who can read and write what in Firestore
firebase.json            # Firebase Hosting and rules config
frontend/
├── src/
│   ├── components/      # Map, legend, search bar, forms, report list, banners
│   ├── context/         # AuthContext: who is logged in
│   ├── data/            # The 150 streets and the fictional offender records
│   ├── pages/           # Home (map), street, compare, walk, profile, log in, sign up, about
│   ├── services/        # Firestore (streets, ratings, reports), AI and walking routes
│   ├── utils/           # Street search, averages, picking a street for a walk
│   ├── firebase.js      # Shared Firebase connection (auth, db)
│   └── App.jsx          # Page routes
└── tests/               # npm test
```

## Known limits

- Street averages are calculated in the browser after each rating. Fully trusted averages would need Cloud Functions (Firebase's paid plan).
- The AI only knows the ratings and reports on the site, and it can be wrong. Streets with a low safety score are never recommended.
- The offender data is made up. A real version would only be possible with an official data agreement with the government and a legal review.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, commit and pull request workflow.
