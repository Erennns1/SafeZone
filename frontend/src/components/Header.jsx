import { Link, NavLink } from 'react-router'

// Top bar with the logo and page links. Owner: Eren.
// On Dec 16 it will show the logged in user and a Log out button.
function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <h1>SafeZone</h1>
        <p>Find safe streets in Sarajevo, rated by local residents</p>
      </Link>
      <nav className="nav">
        <NavLink to="/" end>Map</NavLink>
        <NavLink to="/login">Log in</NavLink>
        <NavLink to="/register">Sign up</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </nav>
    </header>
  )
}

export default Header
