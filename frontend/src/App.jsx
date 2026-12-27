import { Routes, Route } from 'react-router'
import DemoBanner from './components/DemoBanner.jsx'
import Header from './components/Header.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import CityPanel from './pages/CityPanel.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import WalkPage from './pages/WalkPage.jsx'
import AreaPage from './pages/AreaPage.jsx'
import StreetPage from './pages/StreetPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import './App.css'

// All pages of the app. Owner: Eren.
// Need a new page? Ask Eren first so two people don't edit this file at once.
function App() {
  return (
    <div className="app">
      <DemoBanner />
      <Header />
      <main className="content">
        <Routes>
          {/* These open inside the home page, next to the map. */}
          <Route path="/" element={<HomePage />}>
            <Route index element={<CityPanel />} />
            <Route path="street/:streetId" element={<StreetPage />} />
            <Route path="area/:areaId" element={<AreaPage />} />
            <Route path="compare" element={<ComparePage />} />
            <Route path="walk" element={<WalkPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
