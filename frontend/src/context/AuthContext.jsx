import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase.js'

// Who is logged in, for the whole app. Owner: Eren.
// Use it in any component:
//   import { useAuth } from '../context/AuthContext.jsx'
//   const { user, loading } = useAuth()
// user is the Firebase user (user.uid, user.displayName, user.email) or null.
// loading is true until Firebase has checked whether someone is logged in.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [, setVersion] = useState(0)

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
  }, [])

  // Call after changing the user's profile (for example the name) so the app shows it.
  function refreshUser() {
    setVersion((version) => version + 1)
  }

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// The hook lives next to its provider so everyone imports both from one file.
// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
