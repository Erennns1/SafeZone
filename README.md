# SafeZone

**Find safe streets in Sarajevo to stay, rent, or buy a home — based on ratings and reports from local residents.**

SafeZone is a community-driven map of Sarajevo. Residents rate the streets they know and report problems they see, and everyone else can use those ratings to decide where to live, rent, or buy.

**Live demo: https://safezone-38a42.web.app**

> **Demo data:** every registered offender record in this app is fictional and does not refer to real people. See the [About page](https://safezone-38a42.web.app/about).

## Features (planned)

- 🗺️ **Interactive map** of Sarajevo with streets colored by their safety score
- ⭐ **Street ratings** from local residents (safety, lighting, noise, cleanliness, …)
- 📝 **Reports** about specific incidents or problems on a street
- 📊 **Street detail page** showing the average score, rating breakdown and recent reports
- 👤 **User accounts** so ratings and reports come from real, accountable users
- 🛡️ **Moderation** to filter out spam and abusive reports

## Team

| Name | GitHub |
|---|---|
| Eren Çapar | [@Erennns1](https://github.com/Erennns1) |
| Yavuz Emre Çelik | [@yavuzemre123](https://github.com/yavuzemre123) |
| Serkan Canbaloğlu | [@serkancn](https://github.com/serkancn) |

## Task Division

Work is split **by feature**: each member builds their feature end-to-end (database, API and UI), so everyone works on every layer of the app.

| Feature | Scope | Owner |
|---|---|---|
| **Users & Authentication** | Sign up, log in, profile page, moderation, deploying to Firebase Hosting | _TBD_ |
| **Map & Streets** | Street / neighborhood data, Sarajevo map, street detail page | _TBD_ |
| **Ratings & Reports** | Rating form, report form, average score, coloring streets by score | _TBD_ |

Shared work (done together): project skeleton, database connection, common UI style, testing and the final presentation.

## Roadmap

| Week | Goal |
|---|---|
| 1 | Agree on the tech stack, set up the project skeleton and database schema |
| 2 | Authentication, showing streets on the map |
| 3 | Ratings, reports, coloring streets by score |
| 4 | Testing, bug fixes, documentation and presentation |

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

## Deploying

The site runs on Firebase Hosting. From the repo root (needs `npm install -g firebase-tools` and `firebase login`):

```bash
cd frontend && npm run build && cd ..
firebase deploy --only hosting
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── MapView.jsx   # Sarajevo map
│   ├── firebase.js       # Shared Firebase connection (auth, db)
│   ├── App.jsx           # Page layout
│   └── main.jsx          # Entry point
└── package.json
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, commit and pull request workflow.
