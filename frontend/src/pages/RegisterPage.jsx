import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase.js'
import { useAuth } from '../context/AuthContext.jsx'

// Firebase error codes → messages people can understand.
const ERROR_MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'This email address is not valid.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/network-request-failed': 'No internet connection. Please try again.',
}

// Sign up page. Owner: Eren.
// Creates the account in Firebase Auth and a users/{uid} document in Firestore.
function RegisterPage() {
  const navigate = useNavigate()
  const { refreshUser } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('Please enter your name.')
      return
    }
    if (!email.trim()) {
      setError('Please enter your email.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password)
      await updateProfile(user, { displayName: trimmedName })
      refreshUser() // so the header shows the new name right away
      await setDoc(doc(db, 'users', user.uid), {
        name: trimmedName,
        email: user.email,
        createdAt: serverTimestamp(),
      })
      navigate('/')
    } catch (err) {
      setError(ERROR_MESSAGES[err.code] || 'Could not create the account. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <h2>Sign up</h2>
      {/* noValidate: browsers write their warnings in their own language, we show ours in English. */}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
          />
          <span className="hint">At least 6 characters.</span>
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  )
}

export default RegisterPage
