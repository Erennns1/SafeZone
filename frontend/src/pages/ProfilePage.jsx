import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from '../context/AuthContext.jsx'
import { getStreets } from '../services/streets.js'
import { areaName, placePath, readArea } from '../utils/places.js'

// Profile page: the user's ratings (Dec 19) and reports (Dec 20). Owner: Eren.
// Only logged in users get here (App.jsx wraps this page in ProtectedRoute).
function ProfilePage() {
  const { user } = useAuth()

  if (!user) {
    return null
  }

  return (
    <div className="page">
      <h2>My profile</h2>
      <p>
        {user.displayName || 'No name'} · {user.email}
      </p>
      <MyRatings userId={user.uid} />
      <MyReports userId={user.uid} />
    </div>
  )
}

// Five stars, the first ones filled.
function Stars({ score }) {
  return (
    <span className="my-stars" role="img" aria-label={`${score} out of 5`}>
      <span>{'★'.repeat(score)}</span>
      {'★'.repeat(5 - score)}
    </span>
  )
}

// Lists every street this user has rated, with the four scores.
function MyRatings({ userId }) {
  const [ratings, setRatings] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    async function load() {
      const myRatings = query(collection(db, 'ratings'), where('userId', '==', userId))
      // Ratings only store the street id, so we also load the streets for their names.
      const [snapshot, streets] = await Promise.all([getDocs(myRatings), getStreets()])
      const streetNames = Object.fromEntries(streets.map((street) => [street.id, street.name]))
      return snapshot.docs.map((rating) => {
        const data = rating.data()
        return { ...data, id: rating.id, streetName: streetNames[data.streetId] || data.streetId }
      })
    }

    load().then(
      (result) => {
        if (active) setRatings(result)
      },
      (err) => {
        console.error(err)
        if (active) setLoadFailed(true)
      },
    )

    return () => {
      active = false
    }
  }, [userId])

  if (loadFailed) {
    return <p role="alert">Could not load your ratings. Refresh the page to try again.</p>
  }

  if (ratings === null) {
    return <p role="status">Loading your ratings...</p>
  }

  return (
    <section>
      <h3>My ratings ({ratings.length})</h3>
      {ratings.length === 0 ? (
        <p>You have not rated any streets yet. Pick a street on the map to rate it.</p>
      ) : (
        <ul className="rating-cards">
          {ratings.map(({ id, streetId, streetName, safety, lighting, noise, cleanliness, night }) => (
            <li key={id}>
              <Link to={`/street/${encodeURIComponent(streetId)}`} className="sign mini-sign">
                {streetName}
              </Link>
              <p>Safety <Stars score={safety} /></p>
              <p>Lighting <Stars score={lighting} /></p>
              <p>Quietness <Stars score={noise} /></p>
              <p>Cleanliness <Stars score={cleanliness} /></p>
              {night && <p>After dark <Stars score={night} /></p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

// Lists every report this user has written, newest first.
function MyReports({ userId }) {
  const [reports, setReports] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    async function load() {
      const myReports = query(collection(db, 'reports'), where('userId', '==', userId))
      const [snapshot, streets] = await Promise.all([getDocs(myReports), getStreets()])
      const streetNames = Object.fromEntries(streets.map((street) => [street.id, street.name]))
      const list = snapshot.docs.map((report) => {
        const data = report.data()
        const area = readArea(data.streetId)
        const placeName = area ? areaName(area, streets) : streetNames[data.streetId] || data.streetId
        return { ...data, id: report.id, placeName }
      })
      // Sorted here instead of in the query, so Firestore needs no extra index.
      return list.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0))
    }

    load().then(
      (result) => {
        if (active) setReports(result)
      },
      (err) => {
        console.error(err)
        if (active) setLoadFailed(true)
      },
    )

    return () => {
      active = false
    }
  }, [userId])

  if (loadFailed) {
    return <p role="alert">Could not load your reports. Refresh the page to try again.</p>
  }

  if (reports === null) {
    return <p role="status">Loading your reports...</p>
  }

  return (
    <section>
      <h3>My reports ({reports.length})</h3>
      {reports.length === 0 ? (
        <p>You have not written any reports yet. Open a street or click on the map to write one.</p>
      ) : (
        <ul className="rows">
          {reports.map(({ id, streetId, placeName, text, createdAt, flagged }) => (
            <li key={id}>
              <Link to={placePath(streetId)}>{placeName}</Link>
              {createdAt && ` · ${createdAt.toDate().toLocaleDateString('en-GB')}`}
              {flagged && ' · hidden after a flag'}
              <p>{text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ProfilePage
