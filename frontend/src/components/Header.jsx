import { Link, NavLink, useNavigate } from 'react-router'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useAuth } from '../context/AuthContext.jsx'

// Top bar with the logo and page links. Owner: Eren.
// Logged in: the user's name, Profile and Log out. Logged out: Log in and Sign up.
function Header() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  async function handleLogout() {
    await signOut(auth)
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        <h1 className="sign">SafeZone</h1>
        <p>Find safe streets in Sarajevo, rated by local residents</p>
      </Link>
      <nav className="nav">
        <NavLink to="/" end>Map</NavLink>
        {!loading && user && (
          <>
            <NavLink to="/profile">Profile</NavLink>
            <span className="nav-user">{user.displayName || user.email}</span>
            <button type="button" className="nav-button" onClick={handleLogout}>
              Log out
            </button>
          </>
        )}
        {!loading && !user && (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header
