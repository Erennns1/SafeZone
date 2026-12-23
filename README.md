# SafeZone

**Find safe streets in Sarajevo to stay, rent, or buy a home — based on ratings and reports from local residents.**

SafeZone is a community-driven map of Sarajevo. Residents rate the streets they know and report problems they see, and everyone else can use those ratings to decide where to live, rent, or buy.

**Live demo: https://safezone-38a42.web.app**

> **Demo data:** every registered offender record in this app is fictional and does not refer to real people. See the [About page](https://safezone-38a42.web.app/about).

![Map of Sarajevo with streets colored by safety](docs/screenshots/map.png)

## Features

- 🗺️ **Interactive map** of Sarajevo with 25 streets colored by their safety score, plus a legend
- 🔎 **Street search** that works without Bosnian letters (type "dzemala" to find "Džemala Bijedića")
- ⭐ **Street ratings** from 1 to 5 for safety, lighting, quietness and cleanliness (one rating per person per street)
- 📝 **Reports**: short text reports about a street, newest first
- 📊 **Street detail page** with the average score, a bar for each category and recent reports
- 👨‍👩‍👧 **Family mode**: highlights streets with (fictional) registered offender records and shows an alert on the street page
- 👤 **User accounts**: sign up, log in, and a profile page with your own ratings and reports
- 🛡️ **Moderation**: any logged in user can hide an inappropriate report
- 🔒 **Firestore security rules** so people can only write their own ratings and reports

| Street page | About page |
|---|---|
| ![Street page with offender alert and category scores](docs/screenshots/street.png) | ![About page explaining the demo data](docs/screenshots/about.png) |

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

Then open http://localhost:5173. No extra setup is needed: the Firebase config is already in `src/firebase.js`.

Run the tests with `npm test` (from `frontend/`).

## Deploying

The site runs on Firebase Hosting. From the repo root (needs `npm install -g firebase-tools` and `firebase login`):

```bash
cd frontend && npm run build && cd ..
firebase deploy --only hosting
```

## Project Structure

```
firestore.rules          # Who can read and write what in Firestore
firebase.json            # Firebase Hosting and rules config
frontend/
├── src/
│   ├── components/      # Map, legend, search bar, forms, report list, banners
│   ├── context/         # AuthContext: who is logged in
│   ├── data/            # The 25 streets and the fictional offender records
│   ├── pages/           # Home (map), street, profile, log in, sign up, about
│   ├── services/        # Reading and writing Firestore (streets, ratings, reports)
│   ├── utils/           # Street search
│   ├── firebase.js      # Shared Firebase connection (auth, db)
│   └── App.jsx          # Page routes
└── tests/               # npm test
```

## Known limits

- Street averages are calculated in the browser after each rating. Fully trusted averages would need Cloud Functions (Firebase's paid plan).
- The offender data is made up. A real version would only be possible with an official data agreement with the government and a legal review.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, commit and pull request workflow.
