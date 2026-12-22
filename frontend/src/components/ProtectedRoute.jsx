import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

// Shows the page only to logged in users; everyone else goes to the log in page.
// Owner: Eren. Usage in App.jsx:
//   <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Firebase needs a moment to tell us who is logged in after a page reload.
  if (loading) {
    return <p className="page">Loading...</p>
  }

  // "from" tells the log in page where to send the user back afterwards.
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

export default ProtectedRoute
