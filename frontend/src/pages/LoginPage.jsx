import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useAuth } from '../context/AuthContext.jsx'

// Log in page. Owner: Eren.
const ERROR_MESSAGES = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/invalid-email': 'This email address is not valid.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'No internet connection. Please try again.',
}

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading } = useAuth()
  // Go back to the page that sent us here (for example /profile), or to the map.
  const goBackTo = location.state?.from || '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Already logged in: nothing to do here.
  if (!loading && user && !submitting) return <Navigate to={goBackTo} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }
    setSubmitting(true)

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
      navigate(goBackTo, { replace: true })
    } catch (err) {
      setError(ERROR_MESSAGES[err.code] || 'Could not log in. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <h2>Log in</h2>
      {/* noValidate: browsers write their warnings in their own language, we show ours in English. */}
      <form className="form" onSubmit={handleSubmit} noValidate>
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
            autoComplete="current-password"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
      <p>
        No account yet? <Link to="/register">Sign up</Link>
      </p>
    </div>
  )
}

export default LoginPage
