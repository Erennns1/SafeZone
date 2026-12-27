import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase.js'
import { useAuth } from '../context/AuthContext.jsx'

// Top bar with the logo and page links. Owner: Eren.
// Logged in: the user's name, Profile and Log out. Logged out: Log in and Sign up.
// The Night / Day button changes the colors (see index.css) and remembers the choice.
function Header() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const otherTheme = theme === 'night' ? 'day' : 'night'

  function switchTheme() {
    document.documentElement.dataset.theme = otherTheme
    localStorage.setItem('theme', otherTheme)
    setTheme(otherTheme)
  }

  async function handleLogout() {
    navigate('/') // first, because the profile page sends logged out visitors to the log in page
    await signOut(auth)
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        <h1 className="sign">SafeZone</h1>
        <p>Find a safe street to stay, rent or buy a home in Sarajevo</p>
      </Link>
      <nav className="nav">
        <NavLink to="/" end>Map</NavLink>
        <NavLink to="/about">About</NavLink>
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
        <button type="button" className="nav-button" onClick={switchTheme}>
          {theme === 'night' ? 'Day' : 'Night'}
        </button>
      </nav>
    </header>
  )
}

export default Header
