import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useUser } from '../contexts/UserContext'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  const { userProfile, loading } = useUser()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  // Jika user belum memiliki profil, redirect ke profile setup
  if (!userProfile) {
    return <Navigate to="/profile-setup" />
  }

  return children
}

export default ProtectedRoute



