import { Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

// Shows the page only to logged in users; everyone else goes to the log in page.
// Owner: Eren. Usage in App.jsx:
//   <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  // Firebase needs a moment to tell us who is logged in after a page reload.
  if (loading) {
    return <p className="page">Loading...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
