import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import StreetPage from './pages/StreetPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import './App.css'

// All pages of the app. Owner: Eren.
// Need a new page? Ask Eren first so two people don't edit this file at once.
function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>SafeZone</h1>
        <p>Find safe streets in Sarajevo, rated by local residents</p>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/street/:streetId" element={<StreetPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
